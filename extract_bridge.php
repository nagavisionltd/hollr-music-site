<?php
$zip_base64 = $_POST['data'];
$zip_data = base64_decode($zip_base64);
$zip_file = __DIR__ . "/deploy.zip";
file_put_contents($zip_file, $zip_data);

$zip = new ZipArchive;
if ($zip->open($zip_file) === TRUE) {
    if (!is_dir(__DIR__ . "/2026")) {
        mkdir(__DIR__ . "/2026", 0755, true);
    }
    $zip->extractTo(__DIR__ . "/2026");
    $zip->close();
    echo "Deployment successful";
} else {
    echo "Failed to open zip";
}
unlink($zip_file);
unlink(__FILE__);
?>