<?php
class Adategyeztetes extends BaseModule
{
    public function __construct(){
        parent::__construct();
    }
    public function entryPoint()
    {
        $name = $_POST["name"];
        $email = $_POST["email"];
        $token = $_GET["token"];
        $neptun = strtoupper(@$_POST["neptun"]);
        $data["name"] = $name;
        $data["email"] = $email;
        $data["token"] = $token;
        $data["neptun"] = $neptun;
        print json_encode($data, JSON_PRETTY_PRINT);
        return;
    }
}