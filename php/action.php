<?php
if(isset($_POST['field1'])) {
    $data = $_POST['field1'] . "\n";
    $filename = date('YmdHis').".txt";
    if (!file_exists($filename)) {
        $fh = fopen($filename, 'w') or die("Can't create file");
    }
    $ret = file_put_contents($filename, $data, FILE_APPEND | LOCK_EX);
    if($ret === false) {
        die('There was an error writing this file');
    }
    else {
        echo "$ret bytes written to file";
        header("Location:https://localhost/strona-test/html/contact.html");
        exit();
    }
}
else {
   die('no post data to process');
}
?>
