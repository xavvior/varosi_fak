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

        $data["error"]["code"] = 403;
        $data["error"]["message"] = "Hibás felhasználói név vagy jelszó";
        print json_encode($data, JSON_PRETTY_PRINT);

        return;
    }
}