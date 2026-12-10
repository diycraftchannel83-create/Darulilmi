<?php
declare(strict_types=1);
$configFile = __DIR__ . '/config.php';
if (!file_exists($configFile)) { http_response_code(503); header('Content-Type: application/json; charset=utf-8'); echo json_encode(['error'=>'Konfigurasi database belum dibuat. Salin api/config.example.php menjadi api/config.php.']); exit; }
$config = require $configFile;
date_default_timezone_set($config['app_timezone'] ?? 'Asia/Jakarta');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function out(array $data, int $status=200): never { http_response_code($status); echo json_encode($data, JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES); exit; }
function body(): array { $v=json_decode(file_get_contents('php://input'), true); return is_array($v)?$v:[]; }
try {
  $pdo = new PDO('mysql:host='.$config['db_host'].';dbname='.$config['db_name'].';charset=utf8mb4', $config['db_user'], $config['db_pass'], [PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC]);
} catch (Throwable $e) {
  // Simpan detail teknis hanya di log server; jangan bocorkan kredensial atau DSN ke respons publik.
  error_log('[SIAKAD PDO ERROR] ' . get_class($e) . ': ' . $e->getMessage());
  out(['error'=>'Koneksi database gagal. Periksa konfigurasi MySQL.','diagnosticId'=>'SIAKAD_PDO_CONNECTION_FAILED'], 500);
}
function state(PDO $pdo): array { $r=$pdo->query('SELECT payload FROM siakad_state WHERE id=1')->fetch(); if(!$r) out(['error'=>'Tabel siakad_state belum diinisialisasi. Import database/schema.sql.'],500); $d=json_decode($r['payload'],true); return is_array($d)?$d:[]; }
function saveState(PDO $pdo,array $d): void { $s=$pdo->prepare('UPDATE siakad_state SET payload=? WHERE id=1'); $s->execute([json_encode($d,JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES)]); }
function currentUser(PDO $pdo,array $d): ?array { $h=$_SERVER['HTTP_AUTHORIZATION']??''; if(!preg_match('/^Bearer\s+(.+)$/i',$h,$m)) return null; $q=$pdo->prepare('SELECT user_id FROM siakad_sessions WHERE token_hash=? AND expires_at>NOW()'); $q->execute([hash('sha256',trim($m[1]))]); $r=$q->fetch(); if(!$r)return null; foreach(($d['users']??[]) as $u) if(($u['id']??'')===$r['user_id'] && !empty($u['active'])) { unset($u['passwordHash']); return $u; } return null; }
function requireUser(PDO $pdo,array $d): array { $u=currentUser($pdo,$d); if(!$u) out(['error'=>'Sesi tidak valid atau telah berakhir. Silakan masuk kembali.'],401); return $u; }
function requireRole(array $u,array $roles): void { if(!in_array($u['role']??'', $roles,true)) out(['error'=>'Hak akses tidak mencukupi.'],403); }
function issueToken(PDO $pdo,string $userId): string { $t=bin2hex(random_bytes(32)); $q=$pdo->prepare('INSERT INTO siakad_sessions(token_hash,user_id,expires_at) VALUES(?,?,DATE_ADD(NOW(),INTERVAL 12 HOUR))'); $q->execute([hash('sha256',$t),$userId]); return $t; }
function safeUser(array $u): array { unset($u['passwordHash']); return $u; }
$method=$_SERVER['REQUEST_METHOD']??'GET'; $path=parse_url($_SERVER['REQUEST_URI']??'/',PHP_URL_PATH)?:'/'; $path=preg_replace('#^.*/api(?=/|$)#','',$path); if($path==='')$path='/'; $d=state($pdo); $b=body();
if($path==='/auth/status' && $method==='GET') { $admin=false;$sample=false;foreach($d['users'] as $u){if(($u['role']??'')==='admin'&&!empty($u['passwordHash']))$admin=true;elseif(!empty($u['passwordHash']))$sample=true;} out(['adminClaimed'=>!empty($d['adminClaimed'])||$admin,'envPasscodeConfigured'=>false,'sampleAccountsReady'=>$sample]); }
if($path==='/auth/bootstrap-admin' && $method==='POST') { foreach($d['users'] as $u) if(($u['role']??'')==='admin'&&!empty($u['passwordHash'])) out(['error'=>'Administrator sudah dibuat. Silakan login.'],409); $name=trim($b['name']??'');$email=strtolower(trim($b['email']??''));$pass=$b['password']??''; if($name===''||!filter_var($email,FILTER_VALIDATE_EMAIL)||strlen($pass)<6)out(['error'=>'Nama, email valid, dan kata sandi minimal 6 karakter wajib diisi.'],400); foreach($d['users'] as $u)if(strtolower($u['email']??'')===$email)out(['error'=>'Email sudah digunakan.'],409);$u=['id'=>'usr-adm-'.bin2hex(random_bytes(4)),'email'=>$email,'name'=>$name,'role'=>'admin','active'=>true,'createdAt'=>date(DATE_ATOM),'passwordHash'=>password_hash($pass,PASSWORD_DEFAULT)];array_unshift($d['users'],$u);$d['adminClaimed']=true;saveState($pdo,$d);$token=issueToken($pdo,$u['id']);out(['token'=>$token,'user'=>safeUser($u)],201); }
if($path==='/auth/login' && $method==='POST') { $id=strtolower(trim($b['identifier']??''));$pass=$b['password']??'';if($id===''||$pass==='')out(['error'=>'Email / NIM / NIDN dan kata sandi wajib diisi.'],400);$found=null;foreach($d['users'] as $u){$matches=strtolower($u['email']??'')===$id; if(!$matches && ($u['role']??'')==='mahasiswa')foreach($d['students'] as $s)if(strtolower($s['nim']??'')===$id&&($s['userId']??'')===($u['id']??''))$matches=true; if(!$matches && ($u['role']??'')==='dosen')foreach($d['lecturers'] as $l)if(strtolower($l['nidn']??'')===$id&&($l['userId']??'')===($u['id']??''))$matches=true; if($matches){$found=$u;break;}} if(!$found||empty($found['passwordHash'])||!password_verify($pass,$found['passwordHash']))out(['error'=>'Kredensial tidak valid atau kata sandi salah.'],401);if(empty($found['active']))out(['error'=>'Akun dinonaktifkan administrator.'],403);out(['token'=>issueToken($pdo,$found['id']),'user'=>safeUser($found)]); }
if($path==='/auth/me' && $method==='GET') { $u=requireUser($pdo,$d);out(['user'=>$u]); }
if($path==='/public/frontpage' && $method==='GET') { $articles=array_values(array_filter($d['articles'],fn($a)=>($a['status']??'')==='published'));usort($articles,fn($a,$b)=>strcmp($b['publishedAt']??'',$a['publishedAt']??''));$ann=array_slice(array_values(array_filter($d['notifications'],fn($n)=>($n['targetRole']??'')==='semua')),0,6);out(['tahunAkademikAktif'=>$d['tahunAkademikAktif'],'stats'=>['totalMahasiswa'=>count($d['students']),'totalDosen'=>count($d['lecturers']),'totalMataKuliah'=>count($d['courses']),'totalProdi'=>count(array_filter($d['prodiList'],fn($p)=>($p['status']??'')==='Aktif'))],'articles'=>$articles,'announcements'=>$ann]); }
if($path==='/public/pmb' && $method==='POST') { foreach(['nama','telepon','asalSekolah','prodi'] as $k)if(trim($b[$k]??'')==='')out(['error'=>'Nama, telepon, asal sekolah, dan program studi wajib diisi.'],400);$n=count($d['pmbApplications'])+1;$a=$b;$a['id']='pmb-'.bin2hex(random_bytes(4));$a['noPendaftaran']='PMB-2026-'.str_pad((string)$n,4,'0',STR_PAD_LEFT);$a['statusSeleksi']='menunggu';$a['createdAt']=date(DATE_ATOM);$d['pmbApplications'][]=$a;array_unshift($d['notifications'],['id'=>'ntf-'.bin2hex(random_bytes(4)),'judul'=>'Pendaftar PMB Baru: '.$a['nama'],'pesan'=>$a['nama'].' mendaftar ke Prodi '.$a['prodi'].'.','prioritas'=>'akademik','targetRole'=>'dosen','pengirim'=>'Sistem PMB STIT Darul Ilmi','createdAt'=>date(DATE_ATOM),'readBy'=>[]]);saveState($pdo,$d);out(['application'=>$a],201); }
$u=requireUser($pdo,$d);
if($path==='/notifications' && $method==='GET') { $items=array_values(array_filter($d['notifications'],fn($n)=>($u['role']??'')==='admin'||(!empty($n['targetUserId'])?($n['targetUserId']===$u['id']):in_array($n['targetRole']??'', ['semua',$u['role']],true))));out(['notifications'=>$items]); }
if(preg_match('#^/notifications/([^/]+)/read$#',$path,$m)&&$method==='PATCH'){foreach($d['notifications'] as &$n)if(($n['id']??'')===$m[1]){if(!in_array($u['id'],$n['readBy']??[],true))$n['readBy'][]=$u['id'];saveState($pdo,$d);out(['notification'=>$n]);}unset($n);out(['error'=>'Notifikasi tidak ditemukan.'],404);}
if($path==='/notifications'&&$method==='POST'){requireRole($u,['admin','dosen']);if(trim($b['judul']??'')===''||trim($b['pesan']??'')==='')out(['error'=>'Judul dan isi pengumuman wajib diisi.'],400);$n=['id'=>'ntf-'.bin2hex(random_bytes(4)),'judul'=>trim($b['judul']),'pesan'=>trim($b['pesan']),'prioritas'=>$b['prioritas']??'penting','targetRole'=>$b['targetRole']??'semua','pengirim'=>$u['name'],'createdAt'=>date(DATE_ATOM),'readBy'=>[]];array_unshift($d['notifications'],$n);$d['notifications']=array_slice($d['notifications'],0,100);saveState($pdo,$d);out(['notification'=>$n],201);}
// ---- Operasi khusus yang tidak boleh dianggap sebagai CRUD biasa ----
if(preg_match('#^/payments/([^/]+)/pay$#',$path,$m)&&$method==='POST') { $u=requireUser($pdo,$d); foreach($d['payments'] as &$p)if(($p['id']??'')===$m[1]){if(($u['role']??'')==='mahasiswa'&&($p['studentId']??'')!==($u['linkedProfileId']??''))out(['error'=>'Tidak berhak membayar tagihan ini.'],403);$p['status']='lunas';$p['metode']=$b['metode']??'Transfer bank';$p['paidAt']=date(DATE_ATOM);$p['verifiedAt']=date(DATE_ATOM);$p['referensiBayar']='TRX-'.strtoupper(bin2hex(random_bytes(4)));saveState($pdo,$d);out(['payment'=>$p]);}unset($p);out(['error'=>'Tagihan tidak ditemukan.'],404); }
if(preg_match('#^/payments/([^/]+)/verify$#',$path,$m)&&$method==='POST') { requireRole($u,['admin']);foreach($d['payments'] as &$p)if(($p['id']??'')===$m[1]){$p['status']='lunas';$p['paidAt']=$p['paidAt']??date(DATE_ATOM);$p['verifiedAt']=date(DATE_ATOM);saveState($pdo,$d);out(['payment'=>$p]);}unset($p);out(['error'=>'Tagihan tidak ditemukan.'],404); }
if($path==='/payments/generate'&&$method==='POST') { requireRole($u,['admin']);$stu=null;foreach($d['students'] as $x)if(($x['id']??'')===($b['studentId']??''))$stu=$x;if(!$stu||trim($b['komponen']??'')===''||empty($b['nominal']))out(['error'=>'Mahasiswa, komponen, dan nominal wajib diisi.'],400);$item=['id'=>newId('pay'),'studentId'=>$stu['id'],'nim'=>$stu['nim']??'','studentName'=>$stu['nama']??'','prodi'=>$stu['prodi']??'','semester'=>(int)($b['semester']??$stu['semesterAktif']??1),'tahunAkademik'=>$d['tahunAkademikAktif'],'komponen'=>trim($b['komponen']),'nominal'=>(float)$b['nominal'],'jatuhTempo'=>$b['jatuhTempo']??date('Y-m-d',strtotime('+30 days')),'status'=>'belum_bayar','virtualAccount'=>'88001'.preg_replace('/\D/','',$stu['nim']??'')];array_unshift($d['payments'],$item);saveState($pdo,$d);out(['payment'=>$item],201); }
if($path==='/grades/batch'&&$method==='POST') { requireRole($u,['admin','dosen']);$course=null;foreach($d['courses'] as $c)if(($c['id']??'')===($b['courseId']??''))$course=$c;if(!$course||!is_array($b['entries']??null))out(['error'=>'Mata kuliah dan daftar nilai wajib diisi.'],400);$count=0;foreach($b['entries'] as $entry){$stu=null;foreach($d['students'] as $x)if(($x['id']??'')===($entry['studentId']??''))$stu=$x;if(!$stu)continue;$t=(float)($entry['tugas']??0);$uts=(float)($entry['uts']??0);$uas=(float)($entry['uas']??0);$final=round($t*.3+$uts*.3+$uas*.4,2);$letter=$final>=85?'A':($final>=75?'B':($final>=60?'C':($final>=50?'D':'E')));$row=['id'=>newId('grd'),'studentId'=>$stu['id'],'courseId'=>$course['id'],'courseCode'=>$course['kode']??'','courseName'=>$course['nama']??'','sks'=>$course['sks']??0,'semester'=>$stu['semesterAktif']??1,'tahunAkademik'=>$d['tahunAkademikAktif'],'tugas'=>$t,'uts'=>$uts,'uas'=>$uas,'nilaiAkhir'=>$final,'nilaiHuruf'=>$letter,'bobotMutu'=>['A'=>4,'B'=>3,'C'=>2,'D'=>1,'E'=>0][$letter],'published'=>$entry['published']??true,'updatedAt'=>date(DATE_ATOM),'updatedBy'=>$u['name']];$found=false;foreach($d['grades'] as &$g)if(($g['studentId']??'')===$stu['id']&&($g['courseId']??'')===$course['id']&&($g['semester']??0)===($stu['semesterAktif']??1)){$g=$row;$found=true;break;}unset($g);if(!$found)$d['grades'][]=$row;$count++;}saveState($pdo,$d);out(['ok'=>true,'updatedCount'=>$count,'grades'=>$d['grades']]); }
// ---- API umum modul akademik: CRUD berbasis state JSON di MySQL ----
$collections=[
 '/pmb'=>['pmbApplications','applications',['admin','dosen']],
 '/library'=>['libraryResources','resources',null], '/prodi'=>['prodiList','prodiList',null],
 '/classes'=>['classes','classes',null], '/courses'=>['courses','courses',null],
 '/students'=>['students','students',null], '/lecturers'=>['lecturers','lecturers',null],
 '/krs'=>['krs','krsList',null], '/grades'=>['grades','grades',null],
 '/payments'=>['payments','payments',null], '/articles'=>['articles','articles',['admin']],
 '/users'=>['users','users',['admin']]
];
function newId(string $prefix): string { return $prefix.'-'.bin2hex(random_bytes(5)); }
function roleForPath(string $path): array {
 if(in_array($path,['/prodi','/classes','/courses','/students','/lecturers','/users','/articles','/krs','/grades','/payments'],true)) return ['admin'];
 if($path==='/pmb') return ['admin','dosen'];
 return ['admin','dosen'];
}
if($path==='/auth/register-student' && $method==='POST') {
 $name=trim($b['name']??''); $email=strtolower(trim($b['email']??'')); $nim=trim($b['nim']??''); $pass=$b['password']??'';
 if($name===''||!filter_var($email,FILTER_VALIDATE_EMAIL)||$nim===''||strlen($pass)<6) out(['error'=>'Nama, email valid, NIM, dan kata sandi minimal 6 karakter wajib diisi.'],400);
 foreach($d['users'] as $x) if(strtolower($x['email']??'')===$email) out(['error'=>'Email sudah terdaftar.'],409);
 foreach($d['students'] as $x) if(strtolower($x['nim']??'')===strtolower($nim)) out(['error'=>'NIM sudah terdaftar.'],409);
 $uid=newId('usr-stu'); $sid=newId('stu'); $pa=$d['lecturers'][0]['id']??'';
 $stu=['id'=>$sid,'userId'=>$uid,'nim'=>$nim,'nama'=>$name,'email'=>$email,'prodi'=>trim($b['prodi']??'Pendidikan Agama Islam (PAI)'),'angkatan'=>(int)date('Y'),'semesterAktif'=>1,'ipsSebelumnya'=>0,'ipkKumulatif'=>0,'totalSksLulus'=>0,'statusAkademik'=>'Aktif','dosenPaId'=>$pa];
 $usr=['id'=>$uid,'email'=>$email,'name'=>$name,'role'=>'mahasiswa','active'=>true,'linkedProfileId'=>$sid,'createdAt'=>date(DATE_ATOM),'passwordHash'=>password_hash($pass,PASSWORD_DEFAULT)];
 $d['students'][]=$stu; $d['users'][]=$usr; saveState($pdo,$d); out(['token'=>issueToken($pdo,$uid),'user'=>safeUser($usr)],201);
}
$collectionPath=$path; $collectionId=null;
if($path!=='/payments/generate' && preg_match('#^(/(?:pmb|library|prodi|classes|courses|students|lecturers|krs|grades|payments|articles|users))/([^/]+)$#',$path,$cm)) { $collectionPath=$cm[1]; $collectionId=urldecode($cm[2]); }
if(isset($collections[$collectionPath])) {
 [$key,$outKey,$readRoles]=$collections[$collectionPath];
 if($readRoles) requireRole($u,$readRoles);
 $items=$d[$key]??[];
 if($method==='GET') {
   if($key==='students' && ($u['role']??'')==='mahasiswa') $items=array_values(array_filter($items,fn($x)=>($x['id']??'')===($u['linkedProfileId']??'')));
   if($key==='lecturers' && ($u['role']??'')==='dosen') $items=array_values(array_filter($items,fn($x)=>($x['id']??'')===($u['linkedProfileId']??'')));
   if($key==='krs') { if(($u['role']??'')==='mahasiswa') $items=array_values(array_filter($items,fn($x)=>($x['studentId']??'')===($u['linkedProfileId']??''))); elseif(($u['role']??'')==='dosen') $items=array_values(array_filter($items,fn($x)=>($x['dosenPaId']??'')===($u['linkedProfileId']??''))); }
   if($key==='grades' && ($u['role']??'')==='mahasiswa') $items=array_values(array_filter($items,fn($x)=>($x['studentId']??'')===($u['linkedProfileId']??'')));
   if($key==='payments' && ($u['role']??'')==='mahasiswa') $items=array_values(array_filter($items,fn($x)=>($x['studentId']??'')===($u['linkedProfileId']??'')));
   if($key==='users') $items=array_map('safeUser',$items);
   out([$outKey=>$items]);
 }
 $writeRoles=roleForPath($path); if($key==='library') $writeRoles=['admin','dosen'];
 if($method==='POST') {
   requireRole($u,$writeRoles);
   if($key==='notifications'){} // reserved
   $item=$b; if(empty($item['id'])) $item['id']=newId(rtrim(basename($path),'s')?:'rec');
   if($key==='users') { if(empty($item['password'])||strlen((string)$item['password'])<6) out(['error'=>'Kata sandi minimal 6 karakter wajib diisi.'],400); $item['passwordHash']=password_hash($item['password'],PASSWORD_DEFAULT); unset($item['password']); if(empty($item['role']))$item['role']='mahasiswa'; if(!isset($item['active']))$item['active']=true; }
   $items[]=$item; $d[$key]=$items; saveState($pdo,$d); if($key==='users')$item=safeUser($item); $responseKey=['pmbApplications'=>'application','libraryResources'=>'resource','prodiList'=>'prodi','classes'=>'class','courses'=>'course','students'=>'student','lecturers'=>'lecturer','krs'=>'krs','grades'=>'grade','payments'=>'payment','articles'=>'article','users'=>'user'][$key]??'item'; out([$responseKey=>$item],201);
 }
 if($collectionId!==null) { $id=$collectionId; $idx=null; foreach($items as $i=>$x)if(($x['id']??'')===$id){$idx=$i;break;} if($idx===null)out(['error'=>'Data tidak ditemukan.'],404);
   if($method==='PUT'||$method==='PATCH') { requireRole($u,$writeRoles); $updated=array_merge($items[$idx],$b); $updated['id']=$id; if($key==='users'){if(!empty($b['password']))$updated['passwordHash']=password_hash($b['password'],PASSWORD_DEFAULT);unset($updated['password']);} $items[$idx]=$updated;$d[$key]=$items;saveState($pdo,$d);if($key==='users')$updated=safeUser($updated);$responseKey=['pmbApplications'=>'application','libraryResources'=>'resource','prodiList'=>'prodi','classes'=>'class','courses'=>'course','students'=>'student','lecturers'=>'lecturer','krs'=>'krs','grades'=>'grade','payments'=>'payment','articles'=>'article','users'=>'user'][$key]??'item'; out([$responseKey=>$updated]); }
   if($method==='DELETE') { requireRole($u,$writeRoles); array_splice($items,$idx,1);$d[$key]=$items;saveState($pdo,$d);out(['ok'=>true]); }
 }
}
// PMB status workflow.
if(preg_match('#^/pmb/([^/]+)/status$#',$path,$m)&&$method==='POST') { requireRole($u,['admin']); foreach($d['pmbApplications'] as &$a)if(($a['id']??'')===$m[1]){$a['statusSeleksi']=$b['statusSeleksi']??$b['status']??'menunggu';saveState($pdo,$d);out(['application'=>$a]);}unset($a);out(['error'=>'Pendaftar tidak ditemukan.'],404); }
// KRS decisions and basic submission endpoints.
if(preg_match('#^/krs/([^/]+)/validate$#',$path,$m)&&$method==='POST') { requireRole($u,['admin','dosen']); foreach($d['krs'] as &$k)if(($k['id']??'')===$m[1]) { if(($u['role']??'')==='dosen'&&($k['dosenPaId']??'')!==($u['linkedProfileId']??''))out(['error'=>'Anda bukan Dosen PA mahasiswa ini.'],403);$decision=$b['decision']??'';if(!in_array($decision,['disetujui','ditolak'],true))out(['error'=>'Keputusan harus disetujui atau ditolak.'],400);$k['status']=$decision;$k['catatanPA']=trim($b['catatanPA']??'')?:($decision==='disetujui'?'KRS disetujui oleh Dosen PA.':'KRS ditolak.');$k['validatedAt']=date(DATE_ATOM);$k['validatedBy']=$u['name'];saveState($pdo,$d);out(['krs'=>$k]);}unset($k);out(['error'=>'KRS tidak ditemukan.'],404); }
if($path==='/krs/admin'&&$method==='POST') { requireRole($u,['admin']);$item=$b;if(empty($item['id']))$item['id']=newId('krs');$d['krs'][]=$item;saveState($pdo,$d);out(['krs'=>$item],201); }
if($path==='/krs/submit'&&$method==='POST') { $studentId=($u['role']??'')==='mahasiswa'?($u['linkedProfileId']??''):($b['studentId']??'');$stu=null;foreach($d['students'] as $x)if(($x['id']??'')===$studentId)$stu=$x;if(!$stu)out(['error'=>'Profil mahasiswa tidak ditemukan.'],404);$ids=$b['courseIds']??[];if(!is_array($ids)||!count($ids))out(['error'=>'Pilih minimal satu mata kuliah.'],400);$item=['id'=>newId('krs'),'studentId'=>$studentId,'nim'=>$stu['nim']??'','studentName'=>$stu['nama']??'','prodi'=>$stu['prodi']??'','dosenPaId'=>$stu['dosenPaId']??'','semester'=>$stu['semesterAktif']??1,'tahunAkademik'=>$d['tahunAkademikAktif'],'courseIds'=>$ids,'totalSks'=>0,'status'=>'menunggu_pa','submittedAt'=>date(DATE_ATOM),'catatanPA'=>'Menunggu validasi Dosen PA.'];$d['krs'][]=$item;saveState($pdo,$d);out(['krs'=>$item],201); }
if($path==='/reports/academic'&&$method==='GET') { requireRole($u,['admin']);out(['totalMahasiswa'=>count($d['students']),'totalDosen'=>count($d['lecturers']),'totalMataKuliah'=>count($d['courses']),'totalKrs'=>count($d['krs']),'totalPembayaran'=>count($d['payments']),'totalPendaftar'=>count($d['pmbApplications'])]); }
out(['error'=>'Endpoint belum tersedia pada konversi ini: '.$method.' '.$path],501);
