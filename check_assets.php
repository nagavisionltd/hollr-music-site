<?php
$path = __DIR__ . '/2026/assets/roster';
if (is_dir($path)) {
    print_r(scandir($path));
} else {
    echo "Directory not found: $path";
}
unlink(__FILE__);
?>