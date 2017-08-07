<?php
include "config.php";
foreach($_GET AS $key => $value)
    $_GET[$key] = @addslashes(@htmlspecialchars($value));
foreach($_COOKIE AS $key => $value)
    $_COOKIE[$key] = @addslashes(@htmlspecialchars($value));
foreach($_POST AS $key => $value)
    $_POST[$key] = @addslashes(@htmlspecialchars($value));

spl_autoload_register(function ($class) {
    if(is_file("classes/". $class.".php"))
        include_once('classes/' . $class . '.php');
    if(is_file("modules/".$class.".php"))
        include_once('modules/' . $class . '.php');
    if(is_file("beans/".$class.".php"))
        include_once('beans/' . $class . '.php');
});
Database::Connect(DB_HOST, DB_NAME, DB_USER, DB_PASS);
if(isset($_GET["action"])){
    print $_GET["action"];
}else{
    $msg = "Action paraméter megadása kötelező";
    print json_encode($msg);
}
?>