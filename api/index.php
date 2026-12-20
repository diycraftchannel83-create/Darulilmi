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
function state(PDO $pdo): array { $r=$pdo->query('SELECT payload FROM siakad_state WHERE id=1')->fetch(); if(!$r) out(['error'=>'Tabel siakad_state belum diinisialisasi. Import database/schema.sql.'],500); $d=json_decode($r['payload'],true); if(!is_array($d)) $d=[]; if(!isset($d['academicYears'])||!is_array($d['academicYears'])) $d['academicYears']=[]; return $d; }
function saveState(PDO $pdo,array $d): void { $s=$pdo->prepare('UPDATE siakad_state SET payload=? WHERE id=1'); $s->execute([json_encode($d,JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES)]); }
function currentUser(PDO $pdo,array $d): ?array { $h=$_SERVER['HTTP_AUTHORIZATION']??''; if(!preg_match('/^Bearer\\s+(.+)$/i',$h,$m)) return null; $tokenHash=hash('sha256',trim($m[1])); $q=$pdo->prepare('SELECT user_id FROM siakad_sessions WHERE token_hash=? AND expires_at>NOW()'); $q->execute([$tokenHash]); $r=$q->fetch(); if(!$r)return null; foreach(($d['users']??[]) as $u) if(($u['id']??'')===$r['user_id'] && !empty($u['active'])) { $renew=$pdo->prepare('UPDATE siakad_sessions SET expires_at=DATE_ADD(NOW(),INTERVAL 10 MINUTE) WHERE token_hash=?'); $renew->execute([$tokenHash]); unset($u['passwordHash']); return $u; } return null; }
function requireUser(PDO $pdo,array $d): array { $u=currentUser($pdo,$d); if(!$u) out(['error'=>'Sesi tidak valid atau telah berakhir. Silakan masuk kembali.'],401); return $u; }
function requireRole(array $u,array $roles): void { if(!in_array($u['role']??'', $roles,true)) out(['error'=>'Hak akses tidak mencukupi.'],403); }
function issueToken(PDO $pdo,string $userId): string { $t=bin2hex(random_bytes(32)); $q=$pdo->prepare('INSERT INTO siakad_sessions(token_hash,user_id,expires_at) VALUES(?,?,DATE_ADD(NOW(),INTERVAL 10 MINUTE))'); $q->execute([hash('sha256',$t),$userId]); return $t; }
function safeUser(array $u): array { unset($u['passwordHash']); return $u; }
function isAvailableProdi(mixed $name): bool {
  $value=mb_strtolower(trim((string)$name),'UTF-8');
  $value=preg_replace('/\\s*\\(MPI\\)\\s*$/iu','',$value);
  $value=preg_replace('/\\s+/u',' ',$value);
  return $value==='manajemen pendidikan islam';
}
function requireAvailableProdi(array $item, string $key): void {
  $name=$key==='prodiList'?($item['nama']??''):($item['prodi']??'');
  if(!isAvailableProdi($name)) out(['error'=>'Saat ini STIT Darul Ilmi hanya membuka Program Studi Manajemen Pendidikan Islam (MPI).'],400);
}
$method=strtoupper((string)($_SERVER['REQUEST_METHOD']??'GET'));
$requestPath=parse_url((string)($_SERVER['REQUEST_URI']??'/'),PHP_URL_PATH)?:'/';
// Normalize requests whether the host forwards /api/* directly or includes the PHP front controller.
$scriptPath=parse_url((string)($_SERVER['SCRIPT_NAME']??''),PHP_URL_PATH)?:'';
$pathInfo=parse_url((string)($_SERVER['PATH_INFO']??''),PHP_URL_PATH)?:'';
$path=$pathInfo!==''?$pathInfo:$requestPath;
if($scriptPath!=='' && str_starts_with($path,$scriptPath)) $path=substr($path,strlen($scriptPath));
$path=preg_replace('#^.*/api(?=/|$)#','',$path);
$path='/'.ltrim((string)$path,'/');
$path=preg_replace('#/+#','/',$path);
if($path!=='/') $path=rtrim($path,'/');
$d=state($pdo);
 // Migrasi satu kali sesuai instruksi administrator: seluruh tagihan lama dikembalikan ke status belum dibayar.
 // Penanda disimpan di payload agar reset tidak terulang pada request berikutnya.
 if(empty($d['paymentsResetToUnpaid20261211'])) {
   if(!isset($d['payments'])||!is_array($d['payments'])) $d['payments']=[];
   foreach($d['payments'] as &$payment) if(is_array($payment)) {
     $payment['status']='belum_bayar';
     unset($payment['paidAt'],$payment['verifiedAt'],$payment['referensiBayar']);
   }
   unset($payment);
   $d['paymentsResetToUnpaid20261211']=true;
   saveState($pdo,$d);
 }
 $b=body();
if($path==='/auth/status' && $method==='GET') { $admin=false;$sample=false;foreach($d['users'] as $u){if(($u['role']??'')==='admin'&&!empty($u['passwordHash']))$admin=true;elseif(!empty($u['passwordHash']))$sample=true;} out(['adminClaimed'=>!empty($d['adminClaimed'])||$admin,'envPasscodeConfigured'=>false,'sampleAccountsReady'=>$sample]); }
if($path==='/auth/recover-admin' && $method==='POST') {
  // Pemulihan darurat satu kali untuk mengaktifkan kembali akun admin yang sudah ada.
  // Kunci rahasia acak disimpan sebagai hash; pemulihan otomatis terkunci setelah berhasil.
  $recoveryKey=(string)($b['recoveryKey']??'');
  $recoveryEmail=strtolower(trim((string)($b['email']??'')));
  $expectedRecoveryHash='88e5eb1ca511077895771da3f362b3ee9f02320d4122ca42ecb78b9b6bf45ab0';
  if(!hash_equals($expectedRecoveryHash,hash('sha256',$recoveryKey))) out(['error'=>'Kode pemulihan tidak valid.'],403);
  if(!empty($d['adminRecoveryUsed'])) out(['error'=>'Kode pemulihan darurat sudah pernah digunakan.'],410);
  if(!filter_var($recoveryEmail,FILTER_VALIDATE_EMAIL)) out(['error'=>'Masukkan email akun administrator yang benar.'],400);
  $adminIndex=null;
  foreach(($d['users']??[]) as $i=>$account) {
    if(($account['role']??'')==='admin' && strtolower((string)($account['email']??''))===$recoveryEmail) { $adminIndex=$i; break; }
  }
  if($adminIndex===null) out(['error'=>'Akun administrator dengan email tersebut tidak ditemukan.'],404);
  if(!empty($d['users'][$adminIndex]['active'])) out(['error'=>'Akun administrator sudah aktif. Tidak diperlukan pemulihan.'],409);
  $d['users'][$adminIndex]['active']=true;
  $d['adminClaimed']=true;
  $d['adminRecoveryUsed']=true;
  saveState($pdo,$d);
  $admin=$d['users'][$adminIndex];
  out(['token'=>issueToken($pdo,(string)$admin['id']),'user'=>safeUser($admin),'message'=>'Akun administrator berhasil diaktifkan kembali.']);
}
if($path==='/auth/bootstrap-admin' && $method==='POST') { foreach($d['users'] as $u) if(($u['role']??'')==='admin'&&!empty($u['passwordHash'])) out(['error'=>'Administrator sudah dibuat. Silakan login.'],409); $name=trim($b['name']??'');$email=strtolower(trim($b['email']??''));$pass=$b['password']??''; if($name===''||!filter_var($email,FILTER_VALIDATE_EMAIL)||strlen($pass)<6)out(['error'=>'Nama, email valid, dan kata sandi minimal 6 karakter wajib diisi.'],400); foreach($d['users'] as $u)if(strtolower($u['email']??'')===$email)out(['error'=>'Email sudah digunakan.'],409);$u=['id'=>'usr-adm-'.bin2hex(random_bytes(4)),'email'=>$email,'name'=>$name,'role'=>'admin','active'=>true,'createdAt'=>date(DATE_ATOM),'passwordHash'=>password_hash($pass,PASSWORD_DEFAULT)];array_unshift($d['users'],$u);$d['adminClaimed']=true;saveState($pdo,$d);$token=issueToken($pdo,$u['id']);out(['token'=>$token,'user'=>safeUser($u)],201); }
if($path==='/auth/login' && $method==='POST') { $id=strtolower(trim($b['identifier']??''));$pass=$b['password']??'';if($id===''||$pass==='')out(['error'=>'Email / NIM / NIDN dan kata sandi wajib diisi.'],400);$found=null;foreach($d['users'] as $u){$matches=strtolower($u['email']??'')===$id || strtolower($u['username']??'')===$id; if(!$matches && ($u['role']??'')==='mahasiswa')foreach($d['students'] as $s)if(strtolower($s['nim']??'')===$id&&($s['userId']??'')===($u['id']??''))$matches=true; if(!$matches && ($u['role']??'')==='dosen')foreach($d['lecturers'] as $l)if(strtolower($l['nidn']??'')===$id&&($l['userId']??'')===($u['id']??''))$matches=true; if($matches){$found=$u;break;}} if(!$found||empty($found['passwordHash'])||!password_verify($pass,$found['passwordHash']))out(['error'=>'Kredensial tidak valid atau kata sandi salah.'],401);if(empty($found['active']))out(['error'=>'Akun dinonaktifkan administrator.'],403);out(['token'=>issueToken($pdo,$found['id']),'user'=>safeUser($found)]); }
if($path==='/auth/me' && $method==='GET') { $u=requireUser($pdo,$d);
if($path==='/auth/credentials' && $method==='POST') {
  $username=strtolower(trim((string)($b['username']??'')));
  $currentPassword=(string)($b['currentPassword']??'');
  $newPassword=(string)($b['newPassword']??'');
  if(!in_array(($u['role']??''),['mahasiswa','dosen'],true)) out(['error'=>'Pengaturan kredensial mandiri hanya tersedia untuk akun mahasiswa dan dosen.'],403);
  if($username==='' || strlen($username)<3) out(['error'=>'ID Pengguna minimal 3 karakter.'],400);
  if(strlen($newPassword)<8) out(['error'=>'Password baru minimal 8 karakter.'],400);
  if($currentPassword==='' || empty($u['passwordHash']) || !password_verify($currentPassword,(string)$u['passwordHash'])) out(['error'=>'Password saat ini tidak sesuai.'],401);
  foreach(($d['users']??[]) as $other) if(($other['id']??'')!==($u['id']??'')) {
    if(strtolower((string)($other['username']??''))===$username || strtolower((string)($other['email']??''))===$username) out(['error'=>'ID Pengguna sudah dipakai akun lain.'],409);
  }
  foreach($d['users'] as &$account) if(($account['id']??'')===($u['id']??'')) {
    $account['username']=$username;
    $account['passwordHash']=password_hash($newPassword,PASSWORD_DEFAULT);
    $account['updatedAt']=date(DATE_ATOM);
    break;
  }
  unset($account);
  saveState($pdo,$d);
  $revoke=$pdo->prepare('DELETE FROM siakad_sessions WHERE user_id=?');
  $revoke->execute([(string)$u['id']]);
  $token=issueToken($pdo,(string)$u['id']);
  out(['ok'=>true,'username'=>$username,'token'=>$token,'message'=>'ID Pengguna dan password berhasil diperbarui. Sesi login lama telah dicabut.']);
}
out(['user'=>$u]); }
if($path==='/public/frontpage' && $method==='GET') { $articles=array_values(array_filter($d['articles'],fn($a)=>($a['status']??'')==='published'));usort($articles,fn($a,$b)=>strcmp($b['publishedAt']??'',$a['publishedAt']??''));$ann=array_slice(array_values(array_filter($d['notifications'],fn($n)=>($n['targetRole']??'')==='semua')),0,6);out(['tahunAkademikAktif'=>$d['tahunAkademikAktif'],'stats'=>['totalMahasiswa'=>count($d['students']),'totalDosen'=>count($d['lecturers']),'totalMataKuliah'=>count($d['courses']),'totalProdi'=>count(array_filter($d['prodiList'],fn($p)=>(($p['status']??'')==='Aktif' && isAvailableProdi($p['nama']??''))))],'articles'=>$articles,'announcements'=>$ann]); }
if($path==='/public/pmb' && $method==='POST') { $b['prodi']='Manajemen Pendidikan Islam (MPI)'; foreach(['nama','telepon','asalSekolah','prodi'] as $k)if(trim($b[$k]??'')==='')out(['error'=>'Nama, telepon, asal sekolah, dan program studi wajib diisi.'],400);$n=count($d['pmbApplications'])+1;$a=$b;$a['id']='pmb-'.bin2hex(random_bytes(4));$a['noPendaftaran']='PMB-2026-'.str_pad((string)$n,4,'0',STR_PAD_LEFT);$a['statusSeleksi']='menunggu';$a['createdAt']=date(DATE_ATOM);$d['pmbApplications'][]=$a;array_unshift($d['notifications'],['id'=>'ntf-'.bin2hex(random_bytes(4)),'judul'=>'Pendaftar PMB Baru: '.$a['nama'],'pesan'=>$a['nama'].' mendaftar ke Prodi '.$a['prodi'].'.','prioritas'=>'akademik','targetRole'=>'dosen','pengirim'=>'Sistem PMB STIT Darul Ilmi','createdAt'=>date(DATE_ATOM),'readBy'=>[]]);saveState($pdo,$d);out(['application'=>$a],201); }
$u=requireUser($pdo,$d);
// Student assignment submissions: students upload to enrolled courses; lecturers see only their own courses.
if($path==='/assignments' && $method==='GET') {
  requireRole($u,['mahasiswa','dosen']);
  $role=(string)($u['role']??''); $profileId=(string)($u['linkedProfileId']??'');
  $rows=is_array($d['assignmentSubmissions']??null)?$d['assignmentSubmissions']:[];
  $visible=[];
  foreach($rows as $row) {
    if(!is_array($row)) continue;
    if($role==='mahasiswa' && (string)($row['studentId']??'')===$profileId) $visible[]=$row;
    if($role==='dosen' && (string)($row['lecturerId']??'')===$profileId) $visible[]=$row;
  }
  usort($visible,static fn($a,$b)=>strcmp((string)($b['uploadedAt']??''),(string)($a['uploadedAt']??'')));
  out(['submissions'=>$visible]);
}
if($path==='/assignments/upload' && $method==='POST') {
  requireRole($u,['mahasiswa']);
  $profileId=(string)($u['linkedProfileId']??''); $student=null;
  foreach(($d['students']??[]) as $row) if(is_array($row)&&($row['id']??'')===$profileId){$student=$row;break;}
  if(!$student) out(['error'=>'Profil mahasiswa tidak ditemukan.'],403);
  $courseId=trim((string)($_POST['courseId']??'')); $course=null;
  foreach(($d['courses']??[]) as $row) if(is_array($row)&&($row['id']??'')===$courseId){$course=$row;break;}
  if(!$course) out(['error'=>'Mata kuliah tidak ditemukan.'],404);
  $enrolled=false;
  foreach(($d['krs']??[]) as $krs) if(is_array($krs)&&($krs['studentId']??'')===$profileId&&($krs['status']??'')==='disetujui'&&in_array($courseId,(array)($krs['courseIds']??[]),true)) {$enrolled=true;break;}
  if(!$enrolled) out(['error'=>'Anda hanya dapat mengirim tugas untuk mata kuliah yang tercantum pada KRS yang telah disetujui.'],403);
  $lecturerId=(string)($course['dosenId']??''); $lecturer=null;
  foreach(($d['lecturers']??[]) as $row) if(is_array($row)&&($row['id']??'')===$lecturerId){$lecturer=$row;break;}
  if(!$lecturerId||!$lecturer) out(['error'=>'Dosen pengampu mata kuliah ini belum ditetapkan.'],409);
  $upload=$_FILES['file']??null;
  if(!is_array($upload)||($upload['error']??UPLOAD_ERR_NO_FILE)!==UPLOAD_ERR_OK) out(['error'=>'Pilih file tugas yang valid.'],400);
  $size=(int)($upload['size']??0);
  if($size<1||$size>25*1024*1024) out(['error'=>'Ukuran file tugas maksimal 25 MB.'],413);
  if(!is_uploaded_file((string)$upload['tmp_name'])) out(['error'=>'Sumber unggahan tidak valid.'],400);
  $originalName=basename(str_replace('\\','/',(string)($upload['name']??'tugas')));
  $extension=strtolower(pathinfo($originalName,PATHINFO_EXTENSION));
  if(!in_array($extension,['pdf','doc','docx','ppt','pptx','xls','xlsx','txt','zip'],true)) out(['error'=>'Format file tugas tidak didukung.'],415);
  $mime='application/octet-stream';
  if(function_exists('finfo_open')) { $finfo=finfo_open(FILEINFO_MIME_TYPE); if($finfo) { $detected=finfo_file($finfo,(string)$upload['tmp_name']); if(is_string($detected)&&$detected!=='')$mime=$detected; finfo_close($finfo); } }
  $directory=dirname(__DIR__).'/storage/assignments';
  if(!is_dir($directory)&&!mkdir($directory,0755,true)&&!is_dir($directory)) out(['error'=>'Folder penyimpanan tugas tidak dapat dibuat.'],500);
  $storedName='assignment-'.bin2hex(random_bytes(16)).'.'.$extension;
  $absolutePath=$directory.'/'.$storedName;
  if(!move_uploaded_file((string)$upload['tmp_name'],$absolutePath)) out(['error'=>'Server gagal menyimpan berkas tugas.'],500);
  $item=['id'=>newId('asg'),'studentId'=>$profileId,'studentName'=>(string)($student['nama']??$u['name']??''),'nim'=>(string)($student['nim']??''),'courseId'=>$courseId,'courseCode'=>(string)($course['kode']??''),'courseName'=>(string)($course['nama']??''),'lecturerId'=>$lecturerId,'title'=>trim((string)($_POST['title']??''))?:$originalName,'description'=>trim((string)($_POST['description']??'')),'fileName'=>$originalName,'fileType'=>strtoupper($extension),'fileSize'=>$size,'mimeType'=>$mime,'filePath'=>'storage/assignments/'.$storedName,'uploadedAt'=>date(DATE_ATOM)];
  if(!isset($d['assignmentSubmissions'])||!is_array($d['assignmentSubmissions']))$d['assignmentSubmissions']=[];
  array_unshift($d['assignmentSubmissions'],$item);
  try { saveState($pdo,$d); } catch(Throwable $e) { @unlink($absolutePath); error_log('[SIAKAD ASSIGNMENT SAVE] '.$e->getMessage()); out(['error'=>'Berkas tersimpan sementara, tetapi data pengumpulan gagal disimpan.'],500); }
  out(['submission'=>$item,'message'=>'Tugas berhasil dikirim kepada dosen pengampu.'],201);
}
if(preg_match('#^/assignments/([^/]+)/download$#',$path,$assignmentMatch) && $method==='GET') {
  requireRole($u,['mahasiswa','dosen']);
  $submission=null;
  foreach(($d['assignmentSubmissions']??[]) as $row) if(is_array($row)&&($row['id']??'')===urldecode($assignmentMatch[1])){$submission=$row;break;}
  if(!$submission) out(['error'=>'Pengumpulan tugas tidak ditemukan.'],404);
  $profileId=(string)($u['linkedProfileId']??'');
  if(($u['role']??'')==='mahasiswa' && (string)($submission['studentId']??'')!==$profileId) out(['error'=>'Anda tidak memiliki akses ke berkas ini.'],403);
  if(($u['role']??'')==='dosen' && (string)($submission['lecturerId']??'')!==$profileId) out(['error'=>'Berkas ini bukan untuk mata kuliah yang Anda ampu.'],403);
  $relative=(string)($submission['filePath']??''); $absolute=dirname(__DIR__).'/'.ltrim($relative,'/');
  if($relative===''||!is_file($absolute)||!is_readable($absolute)) out(['error'=>'Berkas tugas tidak ditemukan di penyimpanan.'],404);
  $binary=file_get_contents($absolute); if(!is_string($binary))out(['error'=>'Berkas tugas gagal dibaca.'],500);
  $name=basename((string)($submission['fileName']??'tugas')); $name=preg_replace('/[\r\n"\\\\]/','_',$name);
  $mime=(string)($submission['mimeType']??'application/octet-stream');
  header('Content-Type: '.$mime); header('Content-Length: '.strlen($binary));
  header('Content-Disposition: attachment; filename="'.$name.'"; filename*=UTF-8\'\''.rawurlencode($name));
  header('X-Content-Type-Options: nosniff'); echo $binary; exit;
}

// Upload multipart: binary files live on disk, not inside the large MySQL JSON payload.
if($path==='/library/upload' && $method==='POST') {
  requireRole($u,['admin','dosen']);
  $title=trim((string)($_POST['judul']??''));
  $selectedProdi=trim((string)($_POST['prodi']??''));
  $registeredProdi=array_values(array_filter(($d['prodiList']??[]),static fn($program)=>is_array($program)&&(($program['status']??'')==='Aktif')&&isAvailableProdi($program['nama']??'')));
  $allowedNames=array_map(static fn($program)=>trim((string)($program['nama']??'')),$registeredProdi);
  if($title===''||$selectedProdi===''||!in_array($selectedProdi,$allowedNames,true)) out(['error'=>'Judul dan Program Studi aktif wajib dipilih.'],400);
  $upload=$_FILES['file']??null;
  if(!is_array($upload)||($upload['error']??UPLOAD_ERR_NO_FILE)!==UPLOAD_ERR_OK) {
    $code=(int)($upload['error']??UPLOAD_ERR_NO_FILE);
    $message=$code===UPLOAD_ERR_INI_SIZE||$code===UPLOAD_ERR_FORM_SIZE?'Ukuran file melewati batas server.':($code===UPLOAD_ERR_NO_FILE?'Pilih berkas terlebih dahulu.':'Server gagal menerima berkas (kode '.$code.').');
    out(['error'=>$message,'uploadError'=>$code],$code===UPLOAD_ERR_INI_SIZE||$code===UPLOAD_ERR_FORM_SIZE?413:400);
  }
  $size=(int)($upload['size']??0);
  if($size<1||$size>50*1024*1024) out(['error'=>'Ukuran file harus lebih dari 0 dan maksimal 50 MB.'],413);
  if(!is_uploaded_file((string)$upload['tmp_name'])) out(['error'=>'Sumber unggahan tidak valid.'],400);
  $originalName=basename(str_replace('\\','/',(string)($upload['name']??'dokumen')));
  $extension=strtolower(pathinfo($originalName,PATHINFO_EXTENSION));
  $allowedExtensions=['pdf','doc','docx','txt'];
  if(!in_array($extension,$allowedExtensions,true)) out(['error'=>'Format file harus PDF, DOC, DOCX, atau TXT.'],415);
  $mime='application/octet-stream';
  if(function_exists('finfo_open')) { $finfo=finfo_open(FILEINFO_MIME_TYPE); if($finfo) { $detected=finfo_file($finfo,(string)$upload['tmp_name']); if(is_string($detected)&&$detected!=='')$mime=$detected; finfo_close($finfo); } }
  $resourceId=trim((string)($_POST['resourceId']??''));
  $resourceIndex=null;
  if($resourceId!=='') foreach(($d['libraryResources']??[]) as $index=>$resource) if(is_array($resource)&&($resource['id']??'')===$resourceId){$resourceIndex=$index;break;}
  if($resourceId!==''&&$resourceIndex===null) out(['error'=>'Koleksi yang akan diperbarui tidak ditemukan.'],404);
  $directory=dirname(__DIR__).'/storage/library';
  if(!is_dir($directory)&&!mkdir($directory,0755,true)&&!is_dir($directory)) out(['error'=>'Folder penyimpanan perpustakaan tidak dapat dibuat.'],500);
  $storedName='lib-'.bin2hex(random_bytes(16)).'.'.$extension;
  $absolutePath=$directory.'/'.$storedName;
  if(!move_uploaded_file((string)$upload['tmp_name'],$absolutePath)) out(['error'=>'Server gagal menyimpan berkas ke penyimpanan perpustakaan.'],500);
  $oldPath=$resourceIndex!==null?(string)($d['libraryResources'][$resourceIndex]['filePath']??''):'';
  $item=$resourceIndex!==null?$d['libraryResources'][$resourceIndex]:[];
  $item=array_merge($item,[
    'id'=>$resourceId!==''?$resourceId:newId('lib'),
    'judul'=>$title,'penulis'=>trim((string)($_POST['penulis']??'')),
    'kategori'=>(string)($_POST['kategori']??'Modul Kuliah'),'prodi'=>$selectedProdi,
    'mataKuliahTerkait'=>array_values(array_filter(array_map('trim',(array)json_decode((string)($_POST['mataKuliahTerkait']??'[]'),true)))),
    'tahunTerbit'=>(int)($_POST['tahunTerbit']??date('Y')),
    'deskripsi'=>trim((string)($_POST['deskripsi']??'')),
    'contentBody'=>(string)($_POST['contentBody']??''),
    'fileName'=>$originalName,'fileType'=>strtoupper($extension),'fileSize'=>$size,
    'fileSizeLabel'=>$size>=1048576?number_format($size/1048576,1).' MB':number_format(max(1,$size/1024),0).' KB',
    'mimeType'=>$mime,'filePath'=>'storage/library/'.$storedName,
    'uploadedBy'=>(string)($u['name']??$u['email']??''),'uploadedAt'=>date(DATE_ATOM),
    'downloadCount'=>(int)($item['downloadCount']??0)
  ]);
  if($resourceIndex===null) { if(!isset($d['libraryResources'])||!is_array($d['libraryResources']))$d['libraryResources']=[]; array_unshift($d['libraryResources'],$item); }
  else $d['libraryResources'][$resourceIndex]=$item;
  try { saveState($pdo,$d); }
  catch(Throwable $e) { @unlink($absolutePath); error_log('[SIAKAD LIBRARY SAVE] '.$e->getMessage()); out(['error'=>'Berkas tersimpan sementara, tetapi metadata gagal disimpan ke database.','diagnosticId'=>'LIBRARY_METADATA_SAVE_FAILED'],500); }
  if($oldPath!==''&&$oldPath!==$item['filePath']) { $oldAbsolute=dirname(__DIR__).'/'.ltrim($oldPath,'/'); if(is_file($oldAbsolute))@unlink($oldAbsolute); }
  out(['resource'=>$item,'message'=>'Berkas perpustakaan berhasil diunggah.'],201);
}
if(preg_match('#^/library/([^/]+)/download$#',$path,$downloadMatch) && $method==='GET') {
  $resourceId=urldecode($downloadMatch[1]); $resource=null;
  foreach(($d['libraryResources']??[]) as $index=>$row) if(is_array($row)&&($row['id']??'')===$resourceId){$resource=$row;$resourceIndex=$index;break;}
  if(!$resource) out(['error'=>'Dokumen perpustakaan tidak ditemukan.'],404);
  $binary=''; $filePath=(string)($resource['filePath']??'');
  if($filePath!=='') { $absolute=dirname(__DIR__).'/'.ltrim($filePath,'/'); if(!is_file($absolute)||!is_readable($absolute))out(['error'=>'Berkas fisik tidak ditemukan di penyimpanan.'],404); $binary=file_get_contents($absolute); }
  else { $encoded=(string)($resource['fileBase64']??''); if($encoded!=='')$binary=base64_decode($encoded,true); }
  if(!is_string($binary)) out(['error'=>'Data berkas perpustakaan rusak.'],500);
  $name=basename((string)($resource['fileName']??'dokumen'));
  $name=preg_replace('/[\r\n"\\\\]/','_',$name);
  // Repair legacy records whose PDF was stored with a TXT/incorrect MIME label.
  $isPdf=str_starts_with($binary,'%PDF-');
  $extension=strtolower(pathinfo($name,PATHINFO_EXTENSION));
  if($isPdf) {
    if($extension!=='pdf') $name=pathinfo($name,PATHINFO_FILENAME).'.pdf';
    $mime='application/pdf';
  } else {
    $mime=(string)($resource['mimeType']??'');
    if(!preg_match('#^[a-zA-Z0-9.+-]+/[a-zA-Z0-9.+-]+$#',$mime)||$mime==='application/octet-stream') {
      $mime='application/octet-stream';
      if(function_exists('finfo_open')) { $finfo=finfo_open(FILEINFO_MIME_TYPE); if($finfo) { $detected=finfo_buffer($finfo,$binary); if(is_string($detected)&&$detected!=='')$mime=$detected; finfo_close($finfo); } }
    }
  }
  $d['libraryResources'][$resourceIndex]['downloadCount']=(int)($resource['downloadCount']??0)+1; saveState($pdo,$d);
  header('Content-Type: '.$mime);
  header('Content-Length: '.strlen($binary));
  header('Content-Disposition: attachment; filename="'.$name.'"; filename*=UTF-8\'\''.rawurlencode($name));
  header('X-Content-Type-Options: nosniff'); echo $binary; exit;
}
// ---- Template laporan: versi baru diarsipkan tanpa menimpa versi terdahulu ----
if($path==='/report-templates' && $method==='GET') {
  $rows=is_array($d['reportTemplates']??null)?$d['reportTemplates']:[];
  if(($u['role']??'')!=='admin') $rows=array_values(array_filter($rows,static fn($x)=>is_array($x)&&!empty($x['active'])));
  usort($rows,static fn($a,$b)=>strcmp((string)($b['uploadedAt']??''),(string)($a['uploadedAt']??'')));
  $rows=array_map(static function($x){unset($x['fileBase64']);return $x;},$rows);
  out(['templates'=>$rows]);
}
if($path==='/report-templates' && $method==='POST') {
  requireRole($u,['admin']);
  $name=trim((string)($b['name']??'')); $type=(string)($b['reportType']??''); $fileName=basename((string)($b['fileName']??''));
  $fileType=strtoupper((string)($b['fileType']??'')); $encoded=(string)($b['fileBase64']??'');
  $allowed=['krs','khs','transkrip','mahasiswa','dosen','akademik','pembayaran','umum'];
  if($name===''||mb_strlen($name)>120||!in_array($type,$allowed,true)||$fileName===''||!in_array($fileType,['DOCX','XLSX'],true)||strtolower(pathinfo($fileName,PATHINFO_EXTENSION))!==strtolower($fileType)) out(['error'=>'Nama, jenis laporan, dan berkas DOCX/XLSX wajib valid.'],400);
  if($encoded===''||strlen($encoded)>7*1024*1024) out(['error'=>'Berkas kosong atau melebihi batas 5 MB.'],413);
  $binary=base64_decode($encoded,true);
  if($binary===false||strlen($binary)>5*1024*1024) out(['error'=>'Isi berkas tidak valid atau melebihi 5 MB.'],413);
  $key=$type; $versions=[];
  foreach(($d['reportTemplates']??[]) as $idx=>$old) if(is_array($old)&&($old['templateKey']??'')===$key) { $versions[]=(int)($old['version']??1); $d['reportTemplates'][$idx]['active']=false; }
  $version=$versions?max($versions)+1:1;
  $item=['id'=>'rpt-'.bin2hex(random_bytes(8)),'templateKey'=>$key,'name'=>$name,'reportType'=>$type,'fileName'=>$fileName,'fileType'=>$fileType,'mimeType'=>(string)($b['mimeType']??''),'fileSize'=>strlen($binary),'fileBase64'=>$encoded,'version'=>$version,'active'=>true,'uploadedBy'=>(string)($u['name']??$u['email']??'Admin'),'uploadedAt'=>date(DATE_ATOM)];
  if(!isset($d['reportTemplates'])||!is_array($d['reportTemplates']))$d['reportTemplates']=[];
  array_unshift($d['reportTemplates'],$item);
  saveState($pdo,$d);
  out(['ok'=>true,'template'=>array_diff_key($item,['fileBase64'=>true]),'message'=>'Template berhasil disimpan sebagai versi '.$version.'. Versi sebelumnya tetap tersimpan sebagai arsip.'],201);
}

// ---- Mesin laporan terpadu: data dibatasi server sesuai peran akun ----
$reportTypes=['krs','khs','transkrip','mahasiswa','dosen','akademik','pembayaran','umum'];
if($path==='/reports/generate' && $method==='POST') {
  $type=(string)($b['reportType']??'');
  if(!in_array($type,$reportTypes,true)) out(['error'=>'Jenis laporan tidak dikenal.'],400);
  $template=null;
  foreach(($d['reportTemplates']??[]) as $candidate) if(is_array($candidate)&&($candidate['reportType']??'')===$type&&!empty($candidate['active'])) { $template=$candidate; break; }
  if(!$template) out(['error'=>'Template aktif untuk jenis laporan ini belum tersedia. Hubungi administrator.'],404);

  $role=(string)($u['role']??''); $profileId=(string)($u['linkedProfileId']??'');
  $students=is_array($d['students']??null)?$d['students']:[];
  $lecturers=is_array($d['lecturers']??null)?$d['lecturers']:[];
  $courses=is_array($d['courses']??null)?$d['courses']:[];
  $krsList=is_array($d['krs']??null)?$d['krs']:[];
  $grades=is_array($d['grades']??null)?$d['grades']:[];
  $payments=is_array($d['payments']??null)?$d['payments']:[];
  $studentProfile=null; $lecturerProfile=null;
  foreach($students as $item) if(is_array($item)&&($item['id']??'')===$profileId) {$studentProfile=$item;break;}
  foreach($lecturers as $item) if(is_array($item)&&($item['id']??'')===$profileId) {$lecturerProfile=$item;break;}
  if($role==='mahasiswa'&&!$studentProfile) out(['error'=>'Profil mahasiswa tidak ditemukan.'],403);
  if($role==='dosen'&&!$lecturerProfile) out(['error'=>'Profil dosen tidak ditemukan.'],403);
  if($type==='dosen'&&$role==='mahasiswa') out(['error'=>'Mahasiswa tidak memiliki akses ke laporan data dosen.'],403);
  if($type==='pembayaran'&&$role==='dosen') out(['error'=>'Laporan pembayaran hanya dapat diakses Admin dan mahasiswa pemilik tagihan.'],403);

  $studentScope=[];
  if($role==='mahasiswa') $studentScope[(string)$studentProfile['id']]=$studentProfile;
  elseif($role==='dosen') {
    // Dosen dapat mencetak laporan KRS seluruh mahasiswa MPI, bukan hanya mahasiswa PA-nya.
    // Untuk laporan lain, cakupan dosen tetap dibatasi sesuai kewenangan masing-masing.
    foreach($students as $item) if(is_array($item)&&(
      ($type==='krs' && isAvailableProdi($item['prodi']??'')) ||
      ($type!=='krs' && (string)($item['dosenPaId']??'')===$profileId)
    )) $studentScope[(string)$item['id']]=$item;
  } else foreach($students as $item) if(is_array($item)&&isAvailableProdi($item['prodi']??'')) $studentScope[(string)$item['id']]=$item;

  // Untuk laporan KRS, semua dosen boleh mencetak KRS mahasiswa MPI,
  // tanpa memperluas cakupan laporan akademik lain atau hak persetujuan PA.
  $krsStudentScope=$studentScope;
  if($role==='dosen') {
    $krsStudentScope=[];
    foreach($students as $item) if(is_array($item)&&isAvailableProdi($item['prodi']??'')) $krsStudentScope[(string)$item['id']]=$item;
  }

  $rows=[]; $headers=[]; $title='Laporan Akademik'; $fields=[
    'namaKampus'=>'STIT Darul Ilmi Tasikmalaya',
    'tanggalCetak'=>date('d-m-Y H:i'),
    'tahunAkademik'=>(string)($d['tahunAkademikAktif']??'-'),
    'namaPengguna'=>(string)($u['name']??'-'),
    'peran'=>$role
  ];
  if($type==='krs') {
    $title='Laporan Kartu Rencana Studi';
    $scoped=array_values(array_filter($krsList,static fn($x)=>is_array($x)&&isset($krsStudentScope[(string)($x['studentId']??'')])));
    usort($scoped,static fn($a,$b)=>strcmp((string)($b['submittedAt']??''),(string)($a['submittedAt']??'')));
    $requestedKrsId=trim((string)($b['krsId']??''));
    if($requestedKrsId!=='') {
      $scoped=array_values(array_filter($scoped,static fn($x)=>(string)($x['id']??'')===$requestedKrsId));
      if(!$scoped) out(['error'=>'KRS tidak ditemukan atau akun Anda tidak memiliki hak untuk mencetak KRS ini.'],403);
    } elseif($role==='mahasiswa'&&$scoped) $scoped=[$scoped[0]];
    $headers=['NIM','Nama Mahasiswa','Semester','Tahun Akademik','Total SKS','Status KRS','Dosen PA'];
    foreach($scoped as $k) {
      $stu=$krsStudentScope[(string)($k['studentId']??'')]??[];
      $paName='Belum ditetapkan';
      foreach($lecturers as $lec) if(($lec['id']??'')===($k['dosenPaId']??$stu['dosenPaId']??'')) {$paName=(string)($lec['nama']??'-');break;}
      $rows[]=['nim'=>(string)($k['nim']??$stu['nim']??''),'nama'=>(string)($k['studentName']??$stu['nama']??''),'semester'=>(string)($k['semester']??''),'tahunAkademik'=>(string)($k['tahunAkademik']??''),'totalSks'=>(int)($k['totalSks']??0),'status'=>(string)($k['status']??''),'dosenPa'=>$paName];
    }
    $first=$scoped[0]??[]; $stu=$krsStudentScope[(string)($first['studentId']??'')]??[];
    $fields+=['nim'=>(string)($first['nim']??$stu['nim']??''),'namaMahasiswa'=>(string)($first['studentName']??$stu['nama']??''),'prodi'=>(string)($first['prodi']??$stu['prodi']??''),'semester'=>(string)($first['semester']??$stu['semesterAktif']??''),'totalSks'=>(int)($first['totalSks']??0),'statusKrs'=>(string)($first['status']??'Belum Mengisi')];
    if($first) {
      $courseRows=[];
      $courseRefs=$first['courseIds']??[];
      if(is_string($courseRefs)) { $decoded=json_decode($courseRefs,true); $courseRefs=is_array($decoded)?$decoded:preg_split('/[;,|]/',$courseRefs,-1,PREG_SPLIT_NO_EMPTY); }
      if(!is_array($courseRefs)) $courseRefs=[];
      foreach($courseRefs as $courseRef) {
        $courseId=is_array($courseRef)?(string)($courseRef['id']??$courseRef['courseId']??$courseRef['kode']??''):(string)$courseRef;
        foreach($courses as $course) if(in_array($courseId,[(string)($course['id']??''),(string)($course['kode']??''),(string)($course['nama']??'')],true)) {
          $lecturerName=trim((string)($course['dosenNama']??''));
          $lecturerRecord=null;
          foreach($lecturers as $lec) {
            if(!empty($course['dosenId']) && (string)($lec['id']??'')===(string)$course['dosenId']) { $lecturerRecord=$lec; break; }
            if($lecturerName!=='' && strcasecmp(trim((string)($lec['nama']??'')),$lecturerName)===0) $lecturerRecord=$lec;
          }
          if($lecturerRecord!==null) {
            $lecturerName=trim((string)($lecturerRecord['nama']??$lecturerName));
            $lecturerDegree=trim((string)($lecturerRecord['gelar']??''));
            if($lecturerDegree!=='' && stripos($lecturerName,$lecturerDegree)===false) $lecturerName.=', '.$lecturerDegree;
          }
          if($lecturerName==='') $lecturerName='Belum ditetapkan';
          $courseRows[]=['nomor'=>count($courseRows)+1,'kode'=>(string)($course['kode']??''),'mataKuliah'=>(string)($course['nama']??''),'sks'=>(int)($course['sks']??0),'dosen'=>$lecturerName,'jadwal'=>trim((string)($course['hari']??'').' '.(string)($course['jamMulai']??'').' - '.(string)($course['jamSelesai']??''))?:'Belum dijadwalkan'];
          break;
        }
      }
      $headers=['No.','Kode MK','Mata Kuliah','Nama Dosen','Jadwal Kuliah','SKS'];
      $rows=$courseRows;
      $fields['totalSks']=$courseRows?array_sum(array_column($courseRows,'sks')):(int)($first['totalSks']??0);
      $paId=(string)($first['dosenPaId']??$stu['dosenPaId']??''); $paName='Belum ditetapkan'; $paNidn='';
      foreach($lecturers as $lec) {
        if(($lec['id']??'')===$paId) {
          $paName=trim((string)($lec['nama']??'-'));
          $paGelar=trim((string)($lec['gelar']??''));
          if($paGelar!=='' && $paName!=='-' && stripos($paName,$paGelar)===false) $paName.=', '.$paGelar;
          $paNidn=(string)($lec['nidn']??'');
          break;
        }
      }
      $fields['namaDosenPa']=$paName; $fields['nidnDosenPa']=$paNidn;

      // Ambil gelar Ketua Prodi dari master data dosen, tanpa mengarang gelar.
      $ketuaNama='Hj. Dedeh Holipah'; $ketuaNidn='';
      foreach($lecturers as $lec) {
        $namaLec=trim((string)($lec['nama']??''));
        if($namaLec!=='' && stripos($namaLec,'Dedeh Holipah')!==false) {
          $ketuaGelar=trim((string)($lec['gelar']??''));
          if($ketuaGelar!=='' && stripos($namaLec,$ketuaGelar)===false) $namaLec.=', '.$ketuaGelar;
          $ketuaNama=$namaLec;
          $ketuaNidn=(string)($lec['nidn']??'');
          break;
        }
      }
      $fields['namaKetuaProdi']=$ketuaNama;
      $fields['nidnKetuaProdi']=$ketuaNidn;
      $fields['prodi']='Manajemen Pendidikan Islam (MPI)';
    }
  } elseif($type==='khs'||$type==='transkrip') {
    $title=$type==='khs'?'Laporan Kartu Hasil Studi':'Laporan Transkrip Nilai';
    $scoped=array_values(array_filter($grades,static function($g)use($role,$studentScope,$profileId,$courses){if(!is_array($g)||empty($g['published']))return false;if($role==='mahasiswa')return isset($studentScope[(string)($g['studentId']??'')]);if($role==='dosen'){foreach($courses as $c)if(($c['id']??'')===($g['courseId']??'')&&($c['dosenId']??'')===$profileId)return true;return false;}return true;}));
    usort($scoped,static fn($a,$b)=>((int)($a['semester']??0))<=>((int)($b['semester']??0)));
    $headers=['NIM','Nama Mahasiswa','Kode Mata Kuliah','Mata Kuliah','Semester','SKS','Nilai Angka','Nilai Huruf','Bobot Mutu'];
    foreach($scoped as $g){$gradeStudent=[];foreach($students as $candidate)if(($candidate['id']??'')===($g['studentId']??'')){$gradeStudent=$candidate;break;}$rows[]=['nim'=>(string)($gradeStudent['nim']??''),'namaMahasiswa'=>(string)($gradeStudent['nama']??''),'kode'=>(string)($g['courseCode']??''),'mataKuliah'=>(string)($g['courseName']??''),'semester'=>(int)($g['semester']??0),'sks'=>(int)($g['sks']??0),'nilaiAngka'=>(float)($g['nilaiAkhir']??0),'nilaiHuruf'=>(string)($g['nilaiHuruf']??''),'bobotMutu'=>(float)($g['bobotMutu']??0)];}
    $stu=$role==='mahasiswa'?$studentProfile:($scoped?($studentScope[(string)$scoped[0]['studentId']]??[]):[]);
    $fields+=['nim'=>(string)($stu['nim']??''),'namaMahasiswa'=>(string)($stu['nama']??''),'prodi'=>(string)($stu['prodi']??''),'ipk'=>(float)($stu['ipkKumulatif']??0),'totalSksLulus'=>(int)($stu['totalSksLulus']??0),'namaDosen'=>(string)($lecturerProfile['nama']??''),'nidn'=>(string)($lecturerProfile['nidn']??'')];
  } elseif($type==='mahasiswa') {
    $title='Laporan Data Mahasiswa'; $headers=['NIM','Nama','Program Studi','Angkatan','Semester','Status Akademik','IPK'];
    foreach($studentScope as $stu)$rows[]=['nim'=>(string)($stu['nim']??''),'nama'=>(string)($stu['nama']??''),'prodi'=>(string)($stu['prodi']??''),'angkatan'=>(int)($stu['angkatan']??0),'semester'=>(int)($stu['semesterAktif']??0),'status'=>(string)($stu['statusAkademik']??''),'ipk'=>(float)($stu['ipkKumulatif']??0)];
    if($role==='mahasiswa')$fields+=['nim'=>(string)($studentProfile['nim']??''),'namaMahasiswa'=>(string)($studentProfile['nama']??''),'prodi'=>(string)($studentProfile['prodi']??'')];
  } elseif($type==='dosen') {
    $title='Laporan Data Dosen'; $scopedLecturers=$role==='dosen'?[$lecturerProfile]:$lecturers; $headers=['NIDN','Nama Dosen','Program Studi','Jabatan Fungsional','Dosen PA'];
    foreach($scopedLecturers as $lec)$rows[]=['nidn'=>(string)($lec['nidn']??''),'nama'=>(string)($lec['nama']??''),'prodi'=>(string)($lec['prodi']??''),'jabatan'=>(string)($lec['jabatanFungsional']??''),'dosenPa'=>!empty($lec['isDosenPA'])?'Ya':'Tidak'];
  } elseif($type==='pembayaran') {
    $title='Laporan Pembayaran UKT'; $scoped=array_values(array_filter($payments,static fn($p)=>is_array($p)&&isset($studentScope[(string)($p['studentId']??'')]))); $headers=['NIM','Nama','Semester','Komponen','Nominal','Status','Jatuh Tempo'];
    foreach($scoped as $p)$rows[]=['nim'=>(string)($p['nim']??''),'nama'=>(string)($p['studentName']??''),'semester'=>(int)($p['semester']??0),'komponen'=>(string)($p['komponen']??''),'nominal'=>(float)($p['nominal']??0),'status'=>(string)($p['status']??''),'jatuhTempo'=>(string)($p['jatuhTempo']??'')];
  } else {
    $title='Laporan Ringkasan Akademik';
    $headers=['Indikator','Nilai'];
    $scopedKrs=array_values(array_filter($krsList,static fn($x)=>is_array($x)&&isset($studentScope[(string)($x['studentId']??'')])));
    $scopedCourses=$role==='admin'?$courses:array_values(array_filter($courses,static function($c)use($role,$profileId,$scopedKrs){if($role==='dosen')return ($c['dosenId']??'')===$profileId;if($role==='mahasiswa'){foreach($scopedKrs as $k)if(in_array($c['id']??'',is_array($k['courseIds']??null)?$k['courseIds']:[],true))return true;}return false;}));
    $lecturerCount=$role==='admin'?count($lecturers):($role==='dosen'?1:(!empty($studentProfile['dosenPaId'])?1:0));
    $rows=[['indikator'=>'Jumlah Mahasiswa','nilai'=>count($studentScope)],['indikator'=>'Jumlah Dosen','nilai'=>$lecturerCount],['indikator'=>'Jumlah Mata Kuliah','nilai'=>count($scopedCourses)],['indikator'=>'Jumlah KRS','nilai'=>count($scopedKrs)]];
  }
  $fields['judulLaporan']=$title;
  $fields['jumlahBaris']=count($rows);
  $report=['type'=>$type,'title'=>$title,'generatedAt'=>date(DATE_ATOM),'fields'=>$fields,'headers'=>$headers,'rows'=>$rows];
  $historyId='rh-'.bin2hex(random_bytes(8));
  $history=['id'=>$historyId,'templateId'=>(string)$template['id'],'templateVersion'=>(int)($template['version']??1),'templateName'=>(string)($template['name']??''),'templateFileName'=>(string)($template['fileName']??''),'reportType'=>$type,'title'=>$title,'generatedAt'=>date(DATE_ATOM),'generatedBy'=>(string)($u['name']??''),'generatedByUserId'=>(string)($u['id']??''),'generatedByRole'=>$role,'rowCount'=>count($rows),'snapshot'=>$report];
  if(!isset($d['reportHistory'])||!is_array($d['reportHistory']))$d['reportHistory']=[];
  array_unshift($d['reportHistory'],$history);
  if(count($d['reportHistory'])>500)$d['reportHistory']=array_slice($d['reportHistory'],0,500);
  saveState($pdo,$d);
  out(['report'=>$report,'template'=>$template,'history'=>$history],201);
}
if($path==='/reports/history' && $method==='GET') {
  $items=is_array($d['reportHistory']??null)?$d['reportHistory']:[];
  if(($u['role']??'')!=='admin')$items=array_values(array_filter($items,static fn($x)=>is_array($x)&&($x['generatedByUserId']??'')===($u['id']??'')));
  $items=array_map(static function($x){unset($x['snapshot']);return $x;},array_slice($items,0,100));
  out(['history'=>$items]);
}
if(preg_match('#^/reports/history/([^/]+)$#',$path,$m)&&$method==='GET') {
  $history=null; foreach(($d['reportHistory']??[]) as $item)if(is_array($item)&&($item['id']??'')===$m[1]){$history=$item;break;}
  if(!$history)out(['error'=>'Riwayat laporan tidak ditemukan.'],404);
  if(($u['role']??'')!=='admin'&&($history['generatedByUserId']??'')!==($u['id']??''))out(['error'=>'Anda tidak memiliki akses ke riwayat laporan ini.'],403);
  $template=null; foreach(($d['reportTemplates']??[]) as $item)if(is_array($item)&&($item['id']??'')===($history['templateId']??'')){$template=$item;break;}
  if(!$template)out(['error'=>'Versi template yang digunakan sudah tidak tersedia.'],410);
  out(['report'=>$history['snapshot']??[],'template'=>$template,'history'=>$history]);
}


if($path==='/reports/generate' && $method==='POST') {
  $type=(string)($b['reportType']??''); $allowed=['krs','khs','transkrip','mahasiswa','dosen','akademik','pembayaran','umum'];
  if(!in_array($type,$allowed,true))out(['error'=>'Jenis laporan tidak dikenal.'],400);
  $template=null;foreach(($d['reportTemplates']??[]) as $x)if(is_array($x)&&($x['reportType']??'')===$type&&!empty($x['active'])){$template=$x;break;}
  if(!$template)out(['error'=>'Template aktif untuk jenis laporan ini belum tersedia. Hubungi administrator.'],404);
  $role=(string)($u['role']??'');$profileId=(string)($u['linkedProfileId']??'');
  $students=is_array($d['students']??null)?$d['students']:[];$lecturers=is_array($d['lecturers']??null)?$d['lecturers']:[];
  $courses=is_array($d['courses']??null)?$d['courses']:[];$krsList=is_array($d['krs']??null)?$d['krs']:[];
  $grades=is_array($d['grades']??null)?$d['grades']:[];$payments=is_array($d['payments']??null)?$d['payments']:[];
  $studentProfile=null;$lecturerProfile=null;
  foreach($students as $x)if(is_array($x)&&($x['id']??'')===$profileId){$studentProfile=$x;break;}
  foreach($lecturers as $x)if(is_array($x)&&($x['id']??'')===$profileId){$lecturerProfile=$x;break;}
  if($role==='mahasiswa'&&!$studentProfile)out(['error'=>'Profil mahasiswa tidak ditemukan.'],403);
  if($role==='dosen'&&!$lecturerProfile)out(['error'=>'Profil dosen tidak ditemukan.'],403);
  if($type==='dosen'&&$role==='mahasiswa')out(['error'=>'Mahasiswa tidak memiliki akses ke laporan data dosen.'],403);
  if($type==='pembayaran'&&$role==='dosen')out(['error'=>'Laporan pembayaran hanya dapat diakses Admin dan mahasiswa pemilik tagihan.'],403);
  $scope=[];
  if($role==='mahasiswa')$scope[(string)$studentProfile['id']]=$studentProfile;
  elseif($role==='dosen'){
    // Laporan KRS boleh dicetak semua dosen untuk seluruh mahasiswa MPI.
    // Pembatasan PA tetap berlaku untuk jenis laporan selain KRS.
    foreach($students as $x)if(is_array($x)&&(
      ($type==='krs'&&isAvailableProdi($x['prodi']??''))||
      ($type!=='krs'&&($x['dosenPaId']??'')===$profileId)
    ))$scope[(string)$x['id']]=$x;
  }
  else foreach($students as $x)if(is_array($x)&&isAvailableProdi($x['prodi']??''))$scope[(string)$x['id']]=$x;
  // Semua dosen boleh membuat/ mencetak laporan KRS seluruh mahasiswa MPI.
  // Cakupan laporan selain KRS tetap mengikuti mahasiswa bimbingan PA.
  $krsScope=$scope;
  if($role==='dosen'){$krsScope=[];foreach($students as $x)if(is_array($x)&&isAvailableProdi($x['prodi']??''))$krsScope[(string)$x['id']]=$x;}
  $rows=[];$headers=[];$title='Laporan Akademik';
  $fields=['namaKampus'=>'STIT Darul Ilmi Tasikmalaya','tanggalCetak'=>date('d-m-Y H:i'),'tahunAkademik'=>(string)($d['tahunAkademikAktif']??'-'),'namaPengguna'=>(string)($u['name']??'-'),'peran'=>$role];
  if($type==='krs'){
    $title='Laporan Kartu Rencana Studi';$list=array_values(array_filter($krsList,static fn($x)=>is_array($x)&&isset($krsScope[(string)($x['studentId']??'')])));
    usort($list,static fn($a,$b)=>strcmp((string)($b['submittedAt']??''),(string)($a['submittedAt']??'')));if($role==='mahasiswa'&&$list)$list=[$list[0]];
    $headers=['NIM','Nama Mahasiswa','Semester','Tahun Akademik','Total SKS','Status KRS','Dosen PA'];
    foreach($list as $k){$stu=$krsScope[(string)($k['studentId']??'')]??[];$pa='Belum ditetapkan';foreach($lecturers as $l)if(($l['id']??'')===($k['dosenPaId']??$stu['dosenPaId']??'')){$pa=(string)($l['nama']??'-');break;}
      $rows[]=['nim'=>(string)($k['nim']??$stu['nim']??''),'nama'=>(string)($k['studentName']??$stu['nama']??''),'semester'=>(int)($k['semester']??0),'tahunAkademik'=>(string)($k['tahunAkademik']??''),'totalSks'=>(int)($k['totalSks']??0),'status'=>(string)($k['status']??''),'dosenPa'=>$pa];}
    $first=$list[0]??[];$stu=$scope[(string)($first['studentId']??'')]??[];
    $fields+=['nim'=>(string)($first['nim']??$stu['nim']??''),'namaMahasiswa'=>(string)($first['studentName']??$stu['nama']??''),'prodi'=>(string)($first['prodi']??$stu['prodi']??''),'semester'=>(string)($first['semester']??$stu['semesterAktif']??''),'totalSks'=>(int)($first['totalSks']??0),'statusKrs'=>(string)($first['status']??'Belum Mengisi')];
    if($role==='mahasiswa'&&$first){$details=[];foreach(($first['courseIds']??[]) as $cid)foreach($courses as $c)if(($c['id']??'')===$cid)$details[]=['kode'=>(string)($c['kode']??''),'mataKuliah'=>(string)($c['nama']??''),'sks'=>(int)($c['sks']??0),'dosen'=>(string)($c['dosenNama']??''),'hari'=>(string)($c['hari']??''),'jam'=>(string)($c['jamMulai']??'').' - '.(string)($c['jamSelesai']??'')];$headers=['Kode','Mata Kuliah','SKS','Dosen','Hari','Jam'];$rows=$details;$fields['totalSks']=array_sum(array_column($details,'sks'));}
  }elseif($type==='khs'||$type==='transkrip'){
    $title=$type==='khs'?'Laporan Kartu Hasil Studi':'Laporan Transkrip Nilai';
    $list=array_values(array_filter($grades,static function($g)use($scope,$role,$profileId,$courses){if(!is_array($g)||empty($g['published'])||!isset($scope[(string)($g['studentId']??'')]))return false;if($role==='dosen'){foreach($courses as $c)if(($c['id']??'')===($g['courseId']??'')&&($c['dosenId']??'')===$profileId)return true;return false;}return true;}));
    usort($list,static fn($a,$b)=>((int)($a['semester']??0))<=>((int)($b['semester']??0)));$headers=['Kode Mata Kuliah','Mata Kuliah','Semester','SKS','Nilai Angka','Nilai Huruf','Bobot Mutu'];
    foreach($list as $g)$rows[]=['kode'=>(string)($g['courseCode']??''),'mataKuliah'=>(string)($g['courseName']??''),'semester'=>(int)($g['semester']??0),'sks'=>(int)($g['sks']??0),'nilaiAngka'=>(float)($g['nilaiAkhir']??0),'nilaiHuruf'=>(string)($g['nilaiHuruf']??''),'bobotMutu'=>(float)($g['bobotMutu']??0)];
    $stu=$role==='mahasiswa'?$studentProfile:($list?($scope[(string)$list[0]['studentId']]??[]):[]);$fields+=['nim'=>(string)($stu['nim']??''),'namaMahasiswa'=>(string)($stu['nama']??''),'prodi'=>(string)($stu['prodi']??''),'ipk'=>(float)($stu['ipkKumulatif']??0),'totalSksLulus'=>(int)($stu['totalSksLulus']??0)];
  }elseif($type==='mahasiswa'){
    $title='Laporan Data Mahasiswa';$headers=['NIM','Nama','Program Studi','Angkatan','Semester','Status Akademik','IPK'];
    foreach($scope as $s)$rows[]=['nim'=>(string)($s['nim']??''),'nama'=>(string)($s['nama']??''),'prodi'=>(string)($s['prodi']??''),'angkatan'=>(int)($s['angkatan']??0),'semester'=>(int)($s['semesterAktif']??0),'status'=>(string)($s['statusAkademik']??''),'ipk'=>(float)($s['ipkKumulatif']??0)];
    if($role==='mahasiswa')$fields+=['nim'=>(string)($studentProfile['nim']??''),'namaMahasiswa'=>(string)($studentProfile['nama']??''),'prodi'=>(string)($studentProfile['prodi']??'')];
  }elseif($type==='dosen'){
    $title='Laporan Data Dosen';$list=$role==='dosen'?[$lecturerProfile]:$lecturers;$headers=['NIDN','Nama Dosen','Program Studi','Jabatan Fungsional','Dosen PA'];
    foreach($list as $l)$rows[]=['nidn'=>(string)($l['nidn']??''),'nama'=>(string)($l['nama']??''),'prodi'=>(string)($l['prodi']??''),'jabatan'=>(string)($l['jabatanFungsional']??''),'dosenPa'=>!empty($l['isDosenPA'])?'Ya':'Tidak'];
  }elseif($type==='pembayaran'){
    $title='Laporan Pembayaran UKT';$list=array_values(array_filter($payments,static fn($p)=>is_array($p)&&isset($scope[(string)($p['studentId']??'')])));$headers=['NIM','Nama','Semester','Komponen','Nominal','Status','Jatuh Tempo'];
    foreach($list as $p)$rows[]=['nim'=>(string)($p['nim']??''),'nama'=>(string)($p['studentName']??''),'semester'=>(int)($p['semester']??0),'komponen'=>(string)($p['komponen']??''),'nominal'=>(float)($p['nominal']??0),'status'=>(string)($p['status']??''),'jatuhTempo'=>(string)($p['jatuhTempo']??'')];
  }else{$title='Laporan Ringkasan Akademik';$headers=['Indikator','Nilai'];$rows=[['indikator'=>'Jumlah Mahasiswa','nilai'=>count($scope)],['indikator'=>'Jumlah Dosen','nilai'=>count($lecturers)],['indikator'=>'Jumlah Mata Kuliah','nilai'=>count($courses)],['indikator'=>'Jumlah KRS','nilai'=>count($krsList)]];}
  $fields['judulLaporan']=$title;$fields['jumlahBaris']=count($rows);
  $report=['type'=>$type,'title'=>$title,'generatedAt'=>date(DATE_ATOM),'fields'=>$fields,'headers'=>$headers,'rows'=>$rows];
  $hid='rh-'.bin2hex(random_bytes(8));$history=['id'=>$hid,'templateId'=>(string)$template['id'],'templateVersion'=>(int)($template['version']??1),'templateName'=>(string)($template['name']??''),'templateFileName'=>(string)($template['fileName']??''),'reportType'=>$type,'title'=>$title,'generatedAt'=>date(DATE_ATOM),'generatedBy'=>(string)($u['name']??''),'generatedByUserId'=>(string)($u['id']??''),'generatedByRole'=>$role,'rowCount'=>count($rows),'snapshot'=>$report];
  if(!isset($d['reportHistory'])||!is_array($d['reportHistory']))$d['reportHistory']=[];array_unshift($d['reportHistory'],$history);if(count($d['reportHistory'])>500)$d['reportHistory']=array_slice($d['reportHistory'],0,500);saveState($pdo,$d);
  out(['report'=>$report,'template'=>$template,'history'=>$history],201);
}
if($path==='/reports/history'&&$method==='GET'){
  $items=is_array($d['reportHistory']??null)?$d['reportHistory']:[];if(($u['role']??'')!=='admin')$items=array_values(array_filter($items,static fn($x)=>is_array($x)&&($x['generatedByUserId']??'')===($u['id']??'')));
  $items=array_map(static function($x){unset($x['snapshot']);return $x;},array_slice($items,0,100));out(['history'=>$items]);
}
if(preg_match('#^/reports/history/([^/]+)$#',$path,$m)&&$method==='GET'){
  $history=null;foreach(($d['reportHistory']??[]) as $x)if(is_array($x)&&($x['id']??'')===$m[1]){$history=$x;break;}if(!$history)out(['error'=>'Riwayat laporan tidak ditemukan.'],404);
  if(($u['role']??'')!=='admin'&&($history['generatedByUserId']??'')!==($u['id']??''))out(['error'=>'Anda tidak memiliki akses ke riwayat laporan ini.'],403);
  $template=null;foreach(($d['reportTemplates']??[]) as $x)if(is_array($x)&&($x['id']??'')===($history['templateId']??'')){$template=$x;break;}if(!$template)out(['error'=>'Versi template yang digunakan sudah tidak tersedia.'],410);
  out(['report'=>$history['snapshot']??[],'template'=>$template,'history'=>$history]);
}

// ---- Konsol payload sistem: khusus administrator ----
if($path==='/system/payloads' && $method==='GET') {
  requireRole($u,['admin']);
  $payloads=[];
  foreach($d as $key=>$value) {
    if(is_array($value) && !in_array($key,['sessions','siakad_sessions'],true)) {
      if($key==='users') $value=array_map('safeUser',$value);
      $payloads[$key]=$value;
    }
  }
  out(['payloads'=>$payloads,'generatedAt'=>date(DATE_ATOM)]);
}
if($path==='/system/payloads/import' && $method==='POST') {
  requireRole($u,['admin']);
  $incoming=$b['payloads']??null;
  if(!is_array($incoming) || array_is_list($incoming)) out(['error'=>'Format cadangan tidak valid. Properti payloads harus berupa objek tabel.'],400);
  $editable=[];
  foreach($d as $key=>$value) if(is_array($value) && !in_array($key,['sessions','siakad_sessions'],true)) $editable[$key]=true;
  $incomingKeys=array_keys($incoming); $expectedKeys=array_keys($editable);
  sort($incomingKeys); sort($expectedKeys);
  if($incomingKeys!==$expectedKeys) out(['error'=>'Cadangan tidak lengkap atau berasal dari struktur database yang berbeda. Tidak ada data yang diubah.'],400);
  $restored=$d;
  foreach($editable as $key=>$_) {
    if(!is_array($incoming[$key])) out(['error'=>'Payload tabel '.$key.' harus berupa array. Tidak ada data yang diubah.'],400);
    $encoded=json_encode($incoming[$key],JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES);
    if($encoded===false || strlen($encoded)>5*1024*1024) out(['error'=>'Payload tabel '.$key.' tidak valid atau melebihi 5 MB. Tidak ada data yang diubah.'],413);
    $restored[$key]=$incoming[$key];
  }
  // File backup tidak menyimpan hash kata sandi. Pertahankan hash akun yang
  // sudah ada dan tolak akun baru yang tidak mempunyai kredensial tepercaya.
  $existingHashes=[];
  foreach(($d['users']??[]) as $existingUser) if(!empty($existingUser['id']) && !empty($existingUser['passwordHash'])) $existingHashes[(string)$existingUser['id']]=$existingUser['passwordHash'];
  foreach(($restored['users']??[]) as &$restoredUser) {
    if(!is_array($restoredUser)) out(['error'=>'Format data pengguna tidak valid. Tidak ada data yang diubah.'],400);
    $userId=(string)($restoredUser['id']??'');
    if($userId==='' || !isset($existingHashes[$userId])) out(['error'=>'Cadangan memuat akun pengguna yang tidak cocok dengan database saat ini. Pemulihan dibatalkan demi keamanan akun.'],400);
    $restoredUser['passwordHash']=$existingHashes[$userId];
  }
  unset($restoredUser);
  saveState($pdo,$restored);
  out(['ok'=>true,'message'=>'Seluruh payload database berhasil dipulihkan.','tables'=>count($editable)]);
}
if($path==='/system/payloads' && $method==='PUT') {
  requireRole($u,['admin']);
  $key=(string)($b['key']??'');
  if($key==='' || !array_key_exists($key,$d) || !is_array($d[$key]) || !is_array($b['value']??null)) {
    out(['error'=>'Nama tabel tidak valid atau payload harus berupa array JSON.'],400);
  }
  if(in_array($key,['sessions','siakad_sessions','adminClaimed'],true)) {
    out(['error'=>'Payload sistem ini tidak dapat diubah melalui editor.'],403);
  }
  $encoded=json_encode($b['value'],JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES);
  if($encoded===false || strlen($encoded)>5*1024*1024) out(['error'=>'Payload tidak valid atau melebihi batas 5 MB.'],413);
  $value=$b['value'];
  if($key==='users') {
    // Hash kata sandi tidak pernah dibaca/ditulis dari editor JSON.
    $existingHashes=[];
    foreach(($d['users']??[]) as $existingUser) if(!empty($existingUser['id'])) $existingHashes[(string)$existingUser['id']]=$existingUser['passwordHash']??null;
    foreach($value as &$editedUser) {
      if(!is_array($editedUser)) continue;
      $id=(string)($editedUser['id']??'');
      unset($editedUser['passwordHash']);
      if($id!=='' && array_key_exists($id,$existingHashes) && $existingHashes[$id]!==null) $editedUser['passwordHash']=$existingHashes[$id];
    }
    unset($editedUser);
  }
  $d[$key]=$value;
  saveState($pdo,$d);
  out(['ok'=>true,'key'=>$key,'count'=>count($value),'message'=>'Payload tabel berhasil disimpan.']);
}
if($path==='/notifications' && $method==='GET') { $items=array_values(array_filter($d['notifications'],fn($n)=>($u['role']??'')==='admin'||(!empty($n['targetUserId'])?($n['targetUserId']===$u['id']):in_array($n['targetRole']??'', ['semua',$u['role']],true))));out(['notifications'=>$items]); }
if(preg_match('#^/notifications/([^/]+)/read$#',$path,$m)&&$method==='PATCH'){foreach($d['notifications'] as &$n)if(($n['id']??'')===$m[1]){if(!in_array($u['id'],$n['readBy']??[],true))$n['readBy'][]=$u['id'];saveState($pdo,$d);out(['notification'=>$n]);}unset($n);out(['error'=>'Notifikasi tidak ditemukan.'],404);}
if($path==='/notifications'&&$method==='POST'){requireRole($u,['admin','dosen']);if(trim($b['judul']??'')===''||trim($b['pesan']??'')==='')out(['error'=>'Judul dan isi pengumuman wajib diisi.'],400);$n=['id'=>'ntf-'.bin2hex(random_bytes(4)),'judul'=>trim($b['judul']),'pesan'=>trim($b['pesan']),'prioritas'=>$b['prioritas']??'penting','targetRole'=>$b['targetRole']??'semua','pengirim'=>$u['name'],'createdAt'=>date(DATE_ATOM),'readBy'=>[]];array_unshift($d['notifications'],$n);$d['notifications']=array_slice($d['notifications'],0,100);saveState($pdo,$d);out(['notification'=>$n],201);}
// ---- Operasi khusus yang tidak boleh dianggap sebagai CRUD biasa ----
if(preg_match('#^/payments/([^/]+)/pay$#',$path,$m)&&$method==='POST') { $u=requireUser($pdo,$d); foreach($d['payments'] as &$p)if(($p['id']??'')===$m[1]){if(($u['role']??'')==='mahasiswa'&&($p['studentId']??'')!==($u['linkedProfileId']??''))out(['error'=>'Tidak berhak membayar tagihan ini.'],403);$p['status']='lunas';$p['metode']=$b['metode']??'Transfer bank';$p['paidAt']=date(DATE_ATOM);$p['verifiedAt']=date(DATE_ATOM);$p['referensiBayar']='TRX-'.strtoupper(bin2hex(random_bytes(4)));saveState($pdo,$d);out(['payment'=>$p]);}unset($p);out(['error'=>'Tagihan tidak ditemukan.'],404); }
if(preg_match('#^/payments/([^/]+)/verify$#',$path,$m)&&$method==='POST') { requireRole($u,['admin']);foreach($d['payments'] as &$p)if(($p['id']??'')===$m[1]){$p['status']='lunas';$p['paidAt']=$p['paidAt']??date(DATE_ATOM);$p['verifiedAt']=date(DATE_ATOM);saveState($pdo,$d);out(['payment'=>$p]);}unset($p);out(['error'=>'Tagihan tidak ditemukan.'],404); }
if($path==='/payments/generate'&&$method==='POST') { requireRole($u,['admin']);$stu=null;foreach($d['students'] as $x)if(($x['id']??'')===($b['studentId']??''))$stu=$x;if(!$stu||trim($b['komponen']??'')===''||empty($b['nominal']))out(['error'=>'Mahasiswa, komponen, dan nominal wajib diisi.'],400);$item=['id'=>newId('pay'),'studentId'=>$stu['id'],'nim'=>$stu['nim']??'','studentName'=>$stu['nama']??'','prodi'=>$stu['prodi']??'','semester'=>(int)($b['semester']??$stu['semesterAktif']??1),'tahunAkademik'=>$d['tahunAkademikAktif'],'komponen'=>trim($b['komponen']),'nominal'=>(float)$b['nominal'],'jatuhTempo'=>$b['jatuhTempo']??date('Y-m-d',strtotime('+30 days')),'status'=>'belum_bayar','virtualAccount'=>'88001'.preg_replace('/\D/','',$stu['nim']??'')];array_unshift($d['payments'],$item);saveState($pdo,$d);out(['payment'=>$item],201); }
if($path==='/grades/batch'&&$method==='POST') {
 requireRole($u,['admin','dosen']);
 $course=null;
 foreach(($d['courses']??[]) as $c) if(($c['id']??'')===($b['courseId']??'')) { $course=$c; break; }
 if(!$course||!is_array($b['entries']??null)) out(['error'=>'Mata kuliah dan daftar nilai wajib diisi.'],400);
 // Dosen hanya boleh mengelola nilai mata kuliah yang secara resmi ditugaskan kepadanya.
 if(($u['role']??'')==='dosen' && (string)($course['dosenId']??'') !== (string)($u['linkedProfileId']??'')) {
   out(['error'=>'Akses ditolak. Anda hanya dapat memberi atau mengubah nilai pada mata kuliah yang Anda ampu.'],403);
 }
 $count=0;
 foreach($b['entries'] as $entry) {
   $stu=null;
   foreach(($d['students']??[]) as $x) if(($x['id']??'')===($entry['studentId']??'')) { $stu=$x; break; }
   if(!$stu) continue;
   // Mahasiswa yang dinilai harus tercatat mengambil mata kuliah ini (KRS) atau termasuk kelas/prodi dan semester mata kuliah.
   $hasKrs=false;
   foreach(($d['krs']??[]) as $k) {
     if(($k['studentId']??'')===($stu['id']??'') && is_array($k['courseIds']??null) && in_array($course['id'],$k['courseIds'],true)) { $hasKrs=true; break; }
   }
   $eligible=$hasKrs || (($stu['prodi']??'')===($course['prodi']??'') && (int)($stu['semesterAktif']??0)===(int)($course['semester']??-1));
   if(!$eligible) {
     if(($u['role']??'')==='dosen') out(['error'=>'Mahasiswa '.($stu['nama']??'terpilih').' tidak terdaftar pada mata kuliah ini.'],403);
     continue;
   }
   $t=(float)($entry['tugas']??0); $uts=(float)($entry['uts']??0); $uas=(float)($entry['uas']??0);
   if($t<0||$t>100||$uts<0||$uts>100||$uas<0||$uas>100) out(['error'=>'Nilai tugas, UTS, dan UAS harus berada pada rentang 0–100.'],400);
   $final=round($t*.3+$uts*.3+$uas*.4,2);
   $letter=$final>=85?'A':($final>=75?'B':($final>=60?'C':($final>=50?'D':'E')));
   $row=['id'=>newId('grd'),'studentId'=>$stu['id'],'courseId'=>$course['id'],'courseCode'=>$course['kode']??'','courseName'=>$course['nama']??'','sks'=>$course['sks']??0,'semester'=>$stu['semesterAktif']??1,'tahunAkademik'=>$d['tahunAkademikAktif'],'tugas'=>$t,'uts'=>$uts,'uas'=>$uas,'nilaiAkhir'=>$final,'nilaiHuruf'=>$letter,'bobotMutu'=>['A'=>4,'B'=>3,'C'=>2,'D'=>1,'E'=>0][$letter],'published'=>$entry['published']??true,'updatedAt'=>date(DATE_ATOM),'updatedBy'=>$u['name']];
   $found=false;
   foreach($d['grades'] as &$g) if(($g['studentId']??'')===$stu['id']&&($g['courseId']??'')===$course['id']&&($g['semester']??0)===($stu['semesterAktif']??1)) { $row['id']=$g['id']??$row['id']; $g=$row; $found=true; break; }
   unset($g);
   if(!$found) $d['grades'][]=$row;
   $count++;
 }
 saveState($pdo,$d);
 out(['ok'=>true,'updatedCount'=>$count,'grades'=>$d['grades']]);
}
// ---- API umum modul akademik: CRUD berbasis state JSON di MySQL ----
$collections=[
 '/pmb'=>['pmbApplications','applications',['admin','dosen']],
 '/library'=>['libraryResources','resources',null], '/prodi'=>['prodiList','prodiList',null],
 '/classes'=>['classes','classes',null], '/courses'=>['courses','courses',null],
 '/academic-years'=>['academicYears','academicYears',['admin']],
 '/students'=>['students','students',null], '/lecturers'=>['lecturers','lecturers',null],
 '/krs'=>['krs','krsList',null], '/grades'=>['grades','grades',null],
 '/payments'=>['payments','payments',null], '/articles'=>['articles','articles',['admin']],
 '/users'=>['users','users',['admin']]
];
function newId(string $prefix): string { return $prefix.'-'.bin2hex(random_bytes(5)); }
function roleForPath(string $path): array {
 if(in_array($path,['/prodi','/classes','/courses','/academic-years','/students','/lecturers','/users','/articles','/krs','/grades','/payments'],true)) return ['admin'];
 if($path==='/pmb') return ['admin','dosen'];
 return ['admin','dosen'];
}
if($path==='/auth/register-student' && $method==='POST') {
 $name=trim($b['name']??''); $email=strtolower(trim($b['email']??'')); $nim=trim($b['nim']??''); $pass=$b['password']??'';
 if($name===''||!filter_var($email,FILTER_VALIDATE_EMAIL)||$nim===''||strlen($pass)<6) out(['error'=>'Nama, email valid, NIM, dan kata sandi minimal 6 karakter wajib diisi.'],400);
 foreach($d['users'] as $x) if(strtolower($x['email']??'')===$email) out(['error'=>'Email sudah terdaftar.'],409);
 foreach($d['students'] as $x) if(strtolower($x['nim']??'')===strtolower($nim)) out(['error'=>'NIM sudah terdaftar.'],409);
 $uid=newId('usr-stu'); $sid=newId('stu'); $pa=$d['lecturers'][0]['id']??'';
 $stu=['id'=>$sid,'userId'=>$uid,'nim'=>$nim,'noKK'=>'','nik'=>'','tahunMasuk'=>(int)date('Y'),'nama'=>$name,'email'=>$email,'prodi'=>'Manajemen Pendidikan Islam (MPI)','angkatan'=>(int)date('Y'),'semesterAktif'=>1,'ipsSebelumnya'=>0,'ipkKumulatif'=>0,'totalSksLulus'=>0,'statusAkademik'=>'Aktif','dosenPaId'=>$pa];
 $usr=['id'=>$uid,'email'=>$email,'name'=>$name,'role'=>'mahasiswa','active'=>true,'linkedProfileId'=>$sid,'createdAt'=>date(DATE_ATOM),'passwordHash'=>password_hash($pass,PASSWORD_DEFAULT)];
 $d['students'][]=$stu; $d['users'][]=$usr; saveState($pdo,$d); out(['token'=>issueToken($pdo,$uid),'user'=>safeUser($usr)],201);
}
$collectionPath=$path; $collectionId=null;
// Keep dedicated KRS workflow endpoints out of the generic /{collection}/{id} CRUD matcher.
// Otherwise /krs/submit is misread as an Admin-only update to a KRS record.
if(!in_array($path,['/payments/generate','/krs/submit','/krs/admin'],true) && preg_match('#^(/(?:pmb|library|prodi|classes|courses|academic-years|students|lecturers|krs|grades|payments|articles|users))/([^/]+)$#',$path,$cm)) { $collectionPath=$cm[1]; $collectionId=urldecode($cm[2]); }
if(isset($collections[$collectionPath])) {
 [$key,$outKey,$readRoles]=$collections[$collectionPath];
 if($readRoles) requireRole($u,$readRoles);
 $items=$d[$key]??[];
 if($method==='GET') {
   if($key==='prodiList') $items=array_values(array_filter($items,fn($x)=>isAvailableProdi($x['nama']??'')));
   if($key==='students' && ($u['role']??'')==='mahasiswa') $items=array_values(array_filter($items,fn($x)=>($x['id']??'')===($u['linkedProfileId']??'')));
   // Semua dosen boleh membaca direktori dosen agar nama Dosen PA mahasiswa
   // tetap terlihat di profil. Penulisan data dosen tetap khusus admin melalui roleForPath().
   if($key==='krs' && ($u['role']??'')==='mahasiswa') $items=array_values(array_filter($items,fn($x)=>($x['studentId']??'')===($u['linkedProfileId']??'')));
   // Semua dosen dapat melihat seluruh riwayat KRS, termasuk yang menunggu, disetujui, dan ditolak.
   // Hak menyetujui/menolak tetap dibatasi hanya untuk Dosen PA pada endpoint /krs/{id}/validate.
   if($key==='grades' && ($u['role']??'')==='mahasiswa') $items=array_values(array_filter($items,fn($x)=>($x['studentId']??'')===($u['linkedProfileId']??'')));
   if($key==='payments' && ($u['role']??'')==='mahasiswa') $items=array_values(array_filter($items,fn($x)=>($x['studentId']??'')===($u['linkedProfileId']??'')));
   if($key==='users') $items=array_map('safeUser',$items);
   out([$outKey=>$items]);
 }
 $writeRoles=roleForPath($path); if($key==='libraryResources') $writeRoles=['admin','dosen'];
 if($method==='POST') {
   requireRole($u,$writeRoles);
   if($key==='notifications'){} // reserved
   $item=$b; if(empty($item['id'])) $item['id']=newId(rtrim(basename($path),'s')?:'rec');
   if($key==='libraryResources') {
     $selectedProdi=trim((string)($item['prodi']??''));
     $registeredProdi=array_values(array_filter(($d['prodiList']??[]),static fn($program)=>is_array($program)&&(($program['status']??'')==='Aktif')&&isAvailableProdi($program['nama']??'')));
     $allowedNames=array_map(static fn($program)=>trim((string)($program['nama']??'')),$registeredProdi);
     if($selectedProdi===''||!in_array($selectedProdi,$allowedNames,true)) out(['error'=>'Pilih Program Studi yang terdaftar dan berstatus Aktif pada Master Data Program Studi.'],400);
     $encodedFile=(string)($item['fileBase64']??'');
     $maxEncoded=(int)ceil((50*1024*1024)/3)*4;
     if(strlen($encodedFile)>$maxEncoded) out(['error'=>'Ukuran file maksimal 50 MB.'],413);
     if($encodedFile!=='') {
       $decodedFile=base64_decode($encodedFile,true);
       if($decodedFile===false) out(['error'=>'Format berkas unggahan tidak valid.'],400);
       if(strlen($decodedFile)>50*1024*1024) out(['error'=>'Ukuran file maksimal 50 MB.'],413);
       unset($decodedFile);
     }
     $item['mataKuliahTerkait']=array_values(array_unique(array_filter(array_map('trim',(array)($item['mataKuliahTerkait']??[])),static fn($name)=>$name!=='')));
   }
   if(in_array($key,['students','lecturers','classes','courses','pmbApplications'],true)) $item['prodi']='Manajemen Pendidikan Islam (MPI)';
   if($key==='prodiList' && !isAvailableProdi($item['nama']??'')) out(['error'=>'Hanya Program Studi Manajemen Pendidikan Islam (MPI) yang tersedia.'],400);
   if($key==='students') {
     $username=strtolower(trim((string)($b['username']??$b['nim']??'')));
     $password=(string)($b['password']??'');
     if($username===''||strlen($password)<6) out(['error'=>'Username wajib diisi dan password minimal 6 karakter.'],400);
     foreach(($d['users']??[]) as $existingUser) {
       if(strtolower((string)($existingUser['username']??''))===$username || strtolower((string)($existingUser['email']??''))===$username) out(['error'=>'Username sudah digunakan akun lain.'],409);
       if(strtolower((string)($existingUser['email']??''))===strtolower(trim((string)($b['email']??''))) || strtolower((string)($existingUser['username']??''))===strtolower(trim((string)($b['email']??'')))) out(['error'=>'Email sudah digunakan akun lain.'],409);
     }
     $studentId=$item['id']; $userId=newId('usr-stu');
     $item['userId']=$userId;
     $d['users'][]=['id'=>$userId,'username'=>$username,'email'=>strtolower(trim((string)($b['email']??''))),'name'=>trim((string)($b['nama']??'')),'role'=>'mahasiswa','active'=>true,'linkedProfileId'=>$studentId,'createdAt'=>date(DATE_ATOM),'passwordHash'=>password_hash($password,PASSWORD_DEFAULT)];
     unset($item['password'],$item['username']);
   }
   if($key==='lecturers') {
     $username=strtolower(trim((string)($b['username']??$b['nidn']??'')));
     $password=(string)($b['password']??'');
     if($username===''||strlen($password)<6) out(['error'=>'Username dosen wajib diisi dan password minimal 6 karakter.'],400);
     foreach(($d['users']??[]) as $existingUser) {
       if(strtolower((string)($existingUser['username']??''))===$username || strtolower((string)($existingUser['email']??''))===$username) out(['error'=>'Username sudah digunakan akun lain.'],409);
       if(strtolower((string)($existingUser['email']??''))===strtolower(trim((string)($b['email']??''))) || strtolower((string)($existingUser['username']??''))===strtolower(trim((string)($b['email']??'')))) out(['error'=>'Email sudah digunakan akun lain.'],409);
     }
     $lecturerId=$item['id']; $userId=newId('usr-lec');
     $item['userId']=$userId;
     $d['users'][]=['id'=>$userId,'username'=>$username,'email'=>strtolower(trim((string)($b['email']??''))),'name'=>trim((string)($b['nama']??'')),'role'=>'dosen','active'=>true,'linkedProfileId'=>$lecturerId,'createdAt'=>date(DATE_ATOM),'passwordHash'=>password_hash($password,PASSWORD_DEFAULT)];
     unset($item['password'],$item['username']);
   }

   if($key==='academicYears') { $item['semesters']=range(1,8); $item['isActive']=!empty($item['isActive']); if($item['isActive']) { foreach($items as &$existingYear) $existingYear['isActive']=false; unset($existingYear); $d['tahunAkademikAktif']=$item['tahunAkademik']??$d['tahunAkademikAktif']; } }
   if($key==='articles') { $now=date(DATE_ATOM); if(empty($item['publishedAt'])) $item['publishedAt']=$now; $item['updatedAt']=$now; }
   if($key==='users') { if(empty($item['password'])||strlen((string)$item['password'])<6) out(['error'=>'Kata sandi minimal 6 karakter wajib diisi.'],400); $item['passwordHash']=password_hash($item['password'],PASSWORD_DEFAULT); unset($item['password']); if(empty($item['role']))$item['role']='mahasiswa'; if(!isset($item['active']))$item['active']=true; }
   $items[]=$item; $d[$key]=$items; saveState($pdo,$d); if($key==='users')$item=safeUser($item); $responseKey=['academicYears'=>'academicYear','pmbApplications'=>'application','libraryResources'=>'resource','prodiList'=>'prodi','classes'=>'class','courses'=>'course','students'=>'student','lecturers'=>'lecturer','krs'=>'krs','grades'=>'grade','payments'=>'payment','articles'=>'article','users'=>'user'][$key]??'item'; out([$responseKey=>$item],201);
 }
 if($collectionId!==null) { $id=$collectionId; $idx=null; foreach($items as $i=>$x)if(($x['id']??'')===$id){$idx=$i;break;} if($idx===null)out(['error'=>'Data tidak ditemukan.'],404);
   if($method==='PUT'||$method==='PATCH') { requireRole($u,$writeRoles); $updated=array_merge($items[$idx],$b); $updated['id']=$id; if($key==='users' && ($items[$idx]['role']??'')==='admin') { $adminCount=count(array_filter($d['users']??[],static fn($account)=>(($account['role']??'')==='admin'))); if($adminCount<=1 && (($updated['role']??'')!=='admin' || empty($updated['active']))) out(['error'=>'Akun Admin terakhir tidak dapat dinonaktifkan atau diubah menjadi role lain. Buat akun Admin lain terlebih dahulu.'],409); }
     if(in_array($key,['students','lecturers','classes','courses','pmbApplications'],true)) $updated['prodi']='Manajemen Pendidikan Islam (MPI)';
     if($key==='prodiList') requireAvailableProdi($updated,$key);
     if($key==='libraryResources') {
       $selectedProdi=trim((string)($updated['prodi']??''));
       $registeredProdi=array_values(array_filter(($d['prodiList']??[]),static fn($program)=>is_array($program)&&(($program['status']??'')==='Aktif')&&isAvailableProdi($program['nama']??'')));
       $allowedNames=array_map(static fn($program)=>trim((string)($program['nama']??'')),$registeredProdi);
       if($selectedProdi===''||!in_array($selectedProdi,$allowedNames,true)) out(['error'=>'Pilih Program Studi yang terdaftar dan berstatus Aktif pada Master Data Program Studi.'],400);
       $encodedFile=(string)($b['fileBase64']??'');
       if($encodedFile!=='') {
         $maxEncoded=(int)ceil((50*1024*1024)/3)*4;
         if(strlen($encodedFile)>$maxEncoded) out(['error'=>'Ukuran file maksimal 50 MB.'],413);
         $decodedFile=base64_decode($encodedFile,true);
         if($decodedFile===false) out(['error'=>'Format berkas unggahan tidak valid.'],400);
         if(strlen($decodedFile)>50*1024*1024) out(['error'=>'Ukuran file maksimal 50 MB.'],413);
         unset($decodedFile);
       }
       if(array_key_exists('mataKuliahTerkait',$b)) $updated['mataKuliahTerkait']=array_values(array_unique(array_filter(array_map('trim',(array)$b['mataKuliahTerkait']),static fn($name)=>$name!=='')));
     }
     if($key==='articles') { $now=date(DATE_ATOM); if(empty($updated['publishedAt'])) $updated['publishedAt']=$updated['updatedAt']??$now; $updated['updatedAt']=$now; }
     if($key==='students') {
       $username=strtolower(trim((string)($b['username']??'')));
       $password=(string)($b['password']??'');
       $linkedUserIndex=null;
       foreach(($d['users']??[]) as $userIndex=>$studentUser) if(($studentUser['id']??'')===($updated['userId']??'') || (($studentUser['role']??'')==='mahasiswa' && ($studentUser['linkedProfileId']??'')===$id)) { $linkedUserIndex=$userIndex; break; }
       if($username==='') $username=strtolower(trim((string)($b['nim']??$updated['nim']??'')));
       if($username==='') out(['error'=>'Username login wajib diisi.'],400);
       foreach(($d['users']??[]) as $userIndex=>$otherUser) if($userIndex!==$linkedUserIndex) {
         if(strtolower((string)($otherUser['username']??''))===$username || strtolower((string)($otherUser['email']??''))===$username) out(['error'=>'Username sudah digunakan akun lain.'],409);
         if(strtolower((string)($otherUser['email']??''))===strtolower(trim((string)($updated['email']??''))) || strtolower((string)($otherUser['username']??''))===strtolower(trim((string)($updated['email']??'')))) out(['error'=>'Email sudah digunakan akun lain.'],409);
       }
       if($linkedUserIndex===null && strlen($password)<6) out(['error'=>'Mahasiswa ini belum memiliki akun. Password minimal 6 karakter wajib dibuat.'],400);
       if($linkedUserIndex===null) {
         $userId=newId('usr-stu'); $updated['userId']=$userId;
         $d['users'][]=['id'=>$userId,'username'=>$username,'email'=>strtolower(trim((string)($updated['email']??''))),'name'=>trim((string)($updated['nama']??'')),'role'=>'mahasiswa','active'=>true,'linkedProfileId'=>$id,'createdAt'=>date(DATE_ATOM),'passwordHash'=>password_hash($password,PASSWORD_DEFAULT)];
       } else {
         $linkedUser=&$d['users'][$linkedUserIndex];
         $linkedUser['username']=$username;
         $linkedUser['email']=strtolower(trim((string)($updated['email']??$linkedUser['email']??'')));
         $linkedUser['name']=trim((string)($updated['nama']??$linkedUser['name']??''));
         $linkedUser['linkedProfileId']=$id; $linkedUser['role']='mahasiswa';
         if($password!=='') { if(strlen($password)<6) out(['error'=>'Password minimal 6 karakter.'],400); $linkedUser['passwordHash']=password_hash($password,PASSWORD_DEFAULT); }
         $updated['userId']=$linkedUser['id']; unset($linkedUser);
       }
       unset($updated['username'],$updated['password']);
     }
     if($key==='lecturers') {
       $username=strtolower(trim((string)($b['username']??'')));
       $password=(string)($b['password']??'');
       $linkedUserIndex=null;
       foreach(($d['users']??[]) as $userIndex=>$lecturerUser) if(($lecturerUser['id']??'')===($updated['userId']??'') || (($lecturerUser['role']??'')==='dosen' && ($lecturerUser['linkedProfileId']??'')===$id)) { $linkedUserIndex=$userIndex; break; }
       if($username==='') $username=strtolower(trim((string)($b['nidn']??$updated['nidn']??'')));
       if($username==='') out(['error'=>'Username login dosen wajib diisi.'],400);
       foreach(($d['users']??[]) as $userIndex=>$otherUser) if($userIndex!==$linkedUserIndex) {
         if(strtolower((string)($otherUser['username']??''))===$username || strtolower((string)($otherUser['email']??''))===$username) out(['error'=>'Username sudah digunakan akun lain.'],409);
         if(strtolower((string)($otherUser['email']??''))===strtolower(trim((string)($updated['email']??''))) || strtolower((string)($otherUser['username']??''))===strtolower(trim((string)($updated['email']??'')))) out(['error'=>'Email sudah digunakan akun lain.'],409);
       }
       if($linkedUserIndex===null && strlen($password)<6) out(['error'=>'Dosen ini belum memiliki akun. Password minimal 6 karakter wajib dibuat.'],400);
       if($linkedUserIndex===null) {
         $userId=newId('usr-lec'); $updated['userId']=$userId;
         $d['users'][]=['id'=>$userId,'username'=>$username,'email'=>strtolower(trim((string)($updated['email']??''))),'name'=>trim((string)($updated['nama']??'')),'role'=>'dosen','active'=>true,'linkedProfileId'=>$id,'createdAt'=>date(DATE_ATOM),'passwordHash'=>password_hash($password,PASSWORD_DEFAULT)];
       } else {
         $linkedUser=&$d['users'][$linkedUserIndex];
         $linkedUser['username']=$username;
         $linkedUser['email']=strtolower(trim((string)($updated['email']??$linkedUser['email']??'')));
         $linkedUser['name']=trim((string)($updated['nama']??$linkedUser['name']??''));
         $linkedUser['linkedProfileId']=$id; $linkedUser['role']='dosen';
         if($password!=='') { if(strlen($password)<6) out(['error'=>'Password minimal 6 karakter.'],400); $linkedUser['passwordHash']=password_hash($password,PASSWORD_DEFAULT); }
         $updated['userId']=$linkedUser['id']; unset($linkedUser);
       }
       unset($updated['username'],$updated['password']);
     }
     if($key==='users'){if(!empty($b['password'])){if(strlen((string)$b['password'])<6)out(['error'=>'Kata sandi minimal 6 karakter.'],400);$updated['passwordHash']=password_hash((string)$b['password'],PASSWORD_DEFAULT);}unset($updated['password']);} if($key==='academicYears'){ $updated['semesters']=range(1,8); if(!empty($updated['isActive'])) { foreach($items as $yearIndex=>&$existingYear) $existingYear['isActive']=($yearIndex===$idx); unset($existingYear); $d['tahunAkademikAktif']=$updated['tahunAkademik']??$d['tahunAkademikAktif']; } } $items[$idx]=$updated;$d[$key]=$items;saveState($pdo,$d);if($key==='users')$updated=safeUser($updated);$responseKey=['academicYears'=>'academicYear','pmbApplications'=>'application','libraryResources'=>'resource','prodiList'=>'prodi','classes'=>'class','courses'=>'course','students'=>'student','lecturers'=>'lecturer','krs'=>'krs','grades'=>'grade','payments'=>'payment','articles'=>'article','users'=>'user'][$key]??'item'; out([$responseKey=>$updated]); }
   if($method==='DELETE') { requireRole($u,$writeRoles); if($key==='users' && ($items[$idx]['role']??'')==='admin') { $adminCount=count(array_filter($d['users']??[],static fn($account)=>(($account['role']??'')==='admin'))); if($adminCount<=1) out(['error'=>'Akun Admin terakhir tidak dapat dihapus. Buat akun Admin lain terlebih dahulu.'],409); } array_splice($items,$idx,1);$d[$key]=$items;saveState($pdo,$d);out(['ok'=>true]); }
 }
}
// PMB status workflow.
if(preg_match('#^/pmb/([^/]+)/status$#',$path,$m)&&$method==='POST') { requireRole($u,['admin']); foreach($d['pmbApplications'] as &$a)if(($a['id']??'')===$m[1]){$a['statusSeleksi']=$b['statusSeleksi']??$b['status']??'menunggu';saveState($pdo,$d);out(['application'=>$a]);}unset($a);out(['error'=>'Pendaftar tidak ditemukan.'],404); }
// KRS decisions and basic submission endpoints.
if(preg_match('#^/krs/([^/]+)/validate$#',$path,$m)&&$method==='POST') { requireRole($u,['admin','dosen']); foreach($d['krs'] as &$k)if(($k['id']??'')===$m[1]) { if(($u['role']??'')==='dosen'&&($k['dosenPaId']??'')!==($u['linkedProfileId']??''))out(['error'=>'Anda bukan Dosen PA mahasiswa ini.'],403);$decision=$b['decision']??'';if(!in_array($decision,['disetujui','ditolak'],true))out(['error'=>'Keputusan harus disetujui atau ditolak.'],400);$k['status']=$decision;$k['catatanPA']=trim($b['catatanPA']??'')?:($decision==='disetujui'?'KRS disetujui oleh Dosen PA.':'KRS ditolak.');$k['validatedAt']=date(DATE_ATOM);$k['validatedBy']=$u['name'];saveState($pdo,$d);out(['krs'=>$k]);}unset($k);out(['error'=>'KRS tidak ditemukan.'],404); }
if($path==='/krs/admin'&&$method==='POST') { requireRole($u,['admin']);$item=$b;if(empty($item['id']))$item['id']=newId('krs');$refs=is_array($item['courseIds']??null)?$item['courseIds']:[];$total=0;foreach($refs as $ref){$key=is_array($ref)?(string)($ref['id']??$ref['courseId']??$ref['kode']??$ref['code']??''):(string)$ref;foreach(($d['courses']??[]) as $course){if(is_array($course)&&($key!==''&&($key===($course['id']??'')||$key===($course['kode']??'')))){$total+=(int)($course['sks']??0);break;}}}$item['totalSks']=$total;$d['krs'][]=$item;saveState($pdo,$d);out(['krs'=>$item],201); }
if($path==='/krs/submit'&&$method==='POST') { requireRole($u,['mahasiswa']); $studentId=($u['role']??'')==='mahasiswa'?($u['linkedProfileId']??''):($b['studentId']??'');$stu=null;foreach($d['students'] as $x)if(($x['id']??'')===$studentId)$stu=$x;if(!$stu)out(['error'=>'Profil mahasiswa tidak ditemukan.'],404);$ids=$b['courseIds']??[];if(!is_array($ids)||!count($ids))out(['error'=>'Pilih minimal satu mata kuliah.'],400);$item=['id'=>newId('krs'),'studentId'=>$studentId,'nim'=>$stu['nim']??'','studentName'=>$stu['nama']??'','prodi'=>$stu['prodi']??'','dosenPaId'=>$stu['dosenPaId']??'','semester'=>$stu['semesterAktif']??1,'tahunAkademik'=>$d['tahunAkademikAktif'],'courseIds'=>$ids,'totalSks'=>array_sum(array_map(static function($ref) use ($d){$key=is_array($ref)?(string)($ref['id']??$ref['courseId']??$ref['kode']??$ref['code']??''):(string)$ref;foreach(($d['courses']??[]) as $course)if(is_array($course)&&$key!==''&&($key===($course['id']??'')||$key===($course['kode']??'')))return (int)($course['sks']??0);return 0;},$ids)),'status'=>'menunggu_pa','submittedAt'=>date(DATE_ATOM),'catatanPA'=>'Menunggu validasi Dosen PA.'];$d['krs'][]=$item;saveState($pdo,$d);out(['krs'=>$item],201); }
// Admin audit for legacy program names stored inside the JSON state payload.
if($path==='/reports/prodi-audit'&&$method==='GET') {
 requireRole($u,['admin']);
 $students=is_array($d['students']??null)?$d['students']:[];
 $counts=[]; $invalid=[];
 foreach($students as $student) {
   if(!is_array($student))continue;
   $name=trim((string)($student['prodi']??''));
   $key=$name!==''?$name:'(Kosong)';
   $counts[$key]=($counts[$key]??0)+1;
   if(!isAvailableProdi($name)) $invalid[]=['id'=>(string)($student['id']??''),'nim'=>(string)($student['nim']??''),'nama'=>(string)($student['nama']??''),'prodi'=>$name!==''?$name:'(Kosong)'];
 }
 ksort($counts,SORT_NATURAL|SORT_FLAG_CASE);
 $prodiRows=is_array($d['prodiList']??null)?$d['prodiList']:[];
 $prodiAuditRows=[];
 foreach($prodiRows as $program) {
   if(!is_array($program))continue;
   $programName=trim((string)($program['nama']??'')); $studentCount=0;
   foreach($students as $student) if(is_array($student)&&trim((string)($student['prodi']??''))===$programName)$studentCount++;
   $prodiAuditRows[]=['id'=>(string)($program['id']??''),'nama'=>$programName,'jumlahMahasiswa'=>$studentCount,'aktif'=>isAvailableProdi($programName)];
 }
 out(['programAktif'=>'Manajemen Pendidikan Islam (MPI)','totalMahasiswa'=>count($students),'mahasiswaMPI'=>count($students)-count($invalid),'mahasiswaProdiLain'=>count($invalid),'ringkasan'=>array_map(static fn($name,$count)=>['prodi'=>$name,'jumlah'=>$count],array_keys($counts),array_values($counts)),'mahasiswaPerluPerbaikan'=>$invalid,'daftarProdi'=>$prodiAuditRows]);
}
// Admin-only actions for the program-study audit panel.
if($path==='/reports/prodi-audit/action'&&$method==='POST') {
 requireRole($u,['admin']); $action=(string)($b['action']??'');
 if($action==='normalize_student') {
   $studentId=trim((string)($b['studentId']??'')); if($studentId==='')out(['error'=>'ID mahasiswa wajib diisi.'],400);
   $found=false; foreach($d['students'] as &$student) if(is_array($student)&&($student['id']??'')===$studentId) { $student['prodi']='Manajemen Pendidikan Islam (MPI)'; $found=true; break; } unset($student);
   if(!$found)out(['error'=>'Mahasiswa tidak ditemukan.'],404);
   saveState($pdo,$d); out(['ok'=>true,'message'=>'Program studi mahasiswa berhasil diperbarui ke MPI.']);
 }
 if($action==='delete_student') {
   $studentId=trim((string)($b['studentId']??'')); if($studentId==='')out(['error'=>'ID mahasiswa wajib diisi.'],400);
   $before=count($d['students']??[]);
   $d['students']=array_values(array_filter($d['students']??[],static fn($student)=>!is_array($student)||($student['id']??'')!==$studentId));
   if(count($d['students'])===$before)out(['error'=>'Mahasiswa tidak ditemukan.'],404);
   // Remove the linked login only; retain KRS, grades, and payment history.
   $d['users']=array_values(array_filter($d['users']??[],static fn($account)=>!is_array($account)||!(($account['role']??'')==='mahasiswa'&&($account['linkedProfileId']??'')===$studentId)));
   saveState($pdo,$d); out(['ok'=>true,'message'=>'Data mahasiswa dan akun login terkait dihapus. Riwayat akademik tetap disimpan.']);
 }
 if($action==='delete_prodi') {
   $prodiId=trim((string)($b['prodiId']??'')); if($prodiId==='')out(['error'=>'ID program studi wajib diisi.'],400);
   $index=null; foreach(($d['prodiList']??[]) as $i=>$program) if(is_array($program)&&($program['id']??'')===$prodiId) { $index=$i; break; }
   if($index===null)out(['error'=>'Data program studi tidak ditemukan.'],404);
   $programName=(string)($d['prodiList'][$index]['nama']??'');
   if(isAvailableProdi($programName))out(['error'=>'Program studi aktif Manajemen Pendidikan Islam (MPI) dilindungi dan tidak dapat dihapus.'],409);
   array_splice($d['prodiList'],$index,1); saveState($pdo,$d); out(['ok'=>true,'message'=>'Data program studi berhasil dihapus dari tabel master.']);
 }
 out(['error'=>'Tindakan audit tidak dikenal.'],400);
}
if($path==='/reports/academic'&&$method==='GET') {
 requireRole($u,['admin']);
 // Build the full report contract consumed by the dashboard and PDF/Excel exports.
 $students=is_array($d['students']??null)?$d['students']:[];
 $lecturers=is_array($d['lecturers']??null)?$d['lecturers']:[];
 $courses=is_array($d['courses']??null)?$d['courses']:[];
 $krsRows=is_array($d['krs']??null)?$d['krs']:[];
 $payments=is_array($d['payments']??null)?$d['payments']:[];
 $programs=array_values(array_filter(is_array($d['prodiList']??null)?$d['prodiList']:[],fn($x)=>isAvailableProdi($x['nama']??'')));
 $activeYear=(string)($d['tahunAkademikAktif']??'');
 $inActiveYear=static function(array $row) use ($activeYear): bool {
   $year=(string)($row['tahunAkademik']??'');
   return $activeYear==='' || $year==='' || $year===$activeYear;
 };
 $activeKrs=array_values(array_filter($krsRows,static fn($row)=>is_array($row)&&$inActiveYear($row)));
 $activePayments=array_values(array_filter($payments,static fn($row)=>is_array($row)&&$inActiveYear($row)));
 $sum=static function(array $rows,string $key): float {
   $total=0.0; foreach($rows as $row) $total+=(float)($row[$key]??0); return $total;
 };
 $average=static function(array $rows,string $key): float {
   if(!$rows)return 0.0; return array_sum(array_map(static fn($row)=>(float)($row[$key]??0),$rows))/count($rows);
 };
 $approved=count(array_filter($activeKrs,static fn($x)=>($x['status']??'')==='disetujui'));
 $pending=count(array_filter($activeKrs,static fn($x)=>($x['status']??'')==='menunggu_pa'));
 $rejected=count(array_filter($activeKrs,static fn($x)=>($x['status']??'')==='ditolak'));
 $submitted=count(array_filter($activeKrs,static fn($x)=>in_array(($x['status']??''),['menunggu_pa','disetujui','ditolak'],true)));
 $paidRows=array_values(array_filter($activePayments,static fn($x)=>($x['status']??'')==='lunas'));
 $totalUkt=$sum($activePayments,'nominal');
 $paidUkt=$sum($paidRows,'nominal');
 $avgIpk=$average($students,'ipkKumulatif');
 $details=[];
 foreach($students as $student) {
   // Dashboard reports only students assigned to the sole active study program (MPI).
   if(!is_array($student)||!isAvailableProdi($student['prodi']??''))continue;
   $sid=(string)($student['id']??'');
   $studentKrs=array_values(array_filter($activeKrs,static fn($x)=>(string)($x['studentId']??'')===$sid));
   usort($studentKrs,static fn($a,$b)=>strcmp((string)($b['submittedAt']??''),(string)($a['submittedAt']??'')));
   $latestKrs=$studentKrs[0]??[];
   $studentPayments=array_values(array_filter($activePayments,static fn($x)=>(string)($x['studentId']??'')===$sid));
   $paidForStudent=array_values(array_filter($studentPayments,static fn($x)=>($x['status']??'')==='lunas'));
   $lecturerName='Belum ditetapkan';
   $assignedPaId=trim((string)($student['dosenPaId']??''));
   foreach($lecturers as $lecturer) {
     if($assignedPaId!=='' && trim((string)($lecturer['id']??''))===$assignedPaId) {
       $lecturerName=trim((string)($lecturer['nama']??'-'));
       break;
     }
   }
   // Kompatibilitas data mahasiswa lama: fallback hanya jika ada tepat satu dosen
   // yang ditandai sebagai Dosen PA, supaya tidak mengarang penugasan.
   if($lecturerName==='Belum ditetapkan') {
     $eligiblePa=array_values(array_filter($lecturers,static fn($lecturer)=>!empty($lecturer['isDosenPA'])));
     if(count($eligiblePa)===1) $lecturerName=trim((string)($eligiblePa[0]['nama']??'Belum ditetapkan'));
   }
   $address=is_array($student['alamat']??null)?$student['alamat']:[];
   $details[]=[
     'nim'=>(string)($student['nim']??''),
     'nama'=>(string)($student['nama']??''),
     'prodi'=>(string)($student['prodi']??'-'),
     'semesterAktif'=>(int)($student['semesterAktif']??1),
     'ipsSebelumnya'=>(float)($student['ipsSebelumnya']??0),
     'ipkKumulatif'=>(float)($student['ipkKumulatif']??0),
     'totalSksLulus'=>(int)($student['totalSksLulus']??0),
     'sksDiambil'=>(int)($latestKrs['totalSks']??0),
     'maxSks'=>(int)($latestKrs['maxSksAllowed']??24),
     'statusKrs'=>(string)($latestKrs['status']??'Belum Mengisi'),
     'statusUkt'=>count($studentPayments)===0?'Belum Ada Tagihan':(count($paidForStudent)===count($studentPayments)?'Lunas':'Belum Lunas'),
     'dosenPaNama'=>$lecturerName,
     'kotaAsal'=>(string)($address['kabupatenKota']??$student['tempatLahir']??'-')
   ];
 }
 // Satukan variasi nama prodi yang hanya berbeda kode singkatan di akhir,
 // misalnya "Manajemen Pendidikan Islam" dan "Manajemen Pendidikan Islam (MPI)".
 $normalizeProdi=static function($name): string {
   $name=trim((string)$name);
   $name=preg_replace('/\\s*\\([A-Z0-9]{2,8}\\)\\s*$/u','',$name);
   $name=preg_replace('/\\s+/u',' ',$name);
   return mb_strtolower(trim($name),'UTF-8');
 };
 $canonicalProdi=[];
 foreach($programs as $program) {
   if(!is_array($program)||trim((string)($program['nama']??''))==='')continue;
   $name=trim((string)$program['nama']);
   $key=$normalizeProdi($name);
   if($key==='')continue;
   // Utamakan nama resmi tanpa akronim sebagai label laporan.
   if(!isset($canonicalProdi[$key])||strlen($name)<strlen($canonicalProdi[$key])) $canonicalProdi[$key]=$name;
 }
 foreach($students as $student) {
   if(!is_array($student)||!isAvailableProdi($student['prodi']??''))continue;
   $name=trim((string)$student['prodi']);
   $key=$normalizeProdi($name);
   if($key!==''&&!isset($canonicalProdi[$key]))$canonicalProdi[$key]=$name;
 }
 $groupedStudents=[];
 foreach($students as $student) {
   if(!is_array($student)||!isAvailableProdi($student['prodi']??''))continue;
   $key=$normalizeProdi($student['prodi']??'');
   if($key==='')continue;
   $groupedStudents[$key][]=$student;
 }
 $prodiBreakdown=[];
 foreach($canonicalProdi as $key=>$prodiName) {
   $groupStudents=$groupedStudents[$key]??[];
   $studentIds=array_fill_keys(array_map(static fn($x)=>(string)($x['id']??''),$groupStudents),true);
   $groupKrs=array_values(array_filter($activeKrs,static fn($x)=>isset($studentIds[(string)($x['studentId']??'')])));
   $groupPayments=array_values(array_filter($activePayments,static fn($x)=>isset($studentIds[(string)($x['studentId']??'')])));
   $groupPaid=array_values(array_filter($groupPayments,static fn($x)=>($x['status']??'')==='lunas'));
   $prodiBreakdown[]=[
     'prodi'=>$prodiName,
     'jumlahMahasiswa'=>count($groupStudents),
     'rataIpk'=>$average($groupStudents,'ipkKumulatif'),
     'rataSks'=>$average($groupKrs,'totalSks'),
     'persentaseLunasUkt'=>count($groupPayments)>0?round(count($groupPaid)/count($groupPayments)*100,1):0
   ];
 }
 usort($prodiBreakdown,static fn($a,$b)=>strcmp($a['prodi'],$b['prodi']));
 out([
   'generatedAt'=>date(DATE_ATOM),
   'tahunAkademikAktif'=>$activeYear,
   'overview'=>[
     'totalMahasiswa'=>count(array_filter($students,static fn($student)=>is_array($student)&&isAvailableProdi($student['prodi']??''))),
     'totalDosen'=>count($lecturers),
     'totalMataKuliah'=>count($courses),
     'rataRataIpk'=>$avgIpk,
     'krsDisetujui'=>$approved,
     'krsMenunggu'=>$pending,
     'krsDitolak'=>$rejected,
     'uktLunasCount'=>count($paidRows),
     'uktTotalNominal'=>$totalUkt,
     'uktTerbayarNominal'=>$paidUkt
   ],
   'prodiBreakdown'=>$prodiBreakdown,
   'studentDetails'=>$details
 ]);
}
out(['error'=>'Endpoint belum tersedia pada konversi ini: '.$method.' '.$path],501);
