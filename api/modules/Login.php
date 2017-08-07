<?php
class Login extends BaseModule
{
    public function __construct(){
        parent::__construct();
    }
    public function entryPoint()
    {
        $neptun = @$_POST["neptun"];
        $szektorutca = explode("/", @$_POST["szektorutca"]);
        $felev = @$_POST["felev"];

        $data["code"] = 0;
        $data["message"] = "Hibás felhasználói név vagy jelszó";
        print json_encode($data, JSON_PRETTY_PRINT);

        return;
    }
}