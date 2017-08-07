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
        if(empty($neptun)){
            $data["code"] = 0;
            $data["modal"]["title"] = "Hiányzó adat";
            $data["modal"]["text"] = "A Neptun kód megadása kötelező! Kérlek pótold a hiányosságokat!";
            print json_encode($data, JSON_PRETTY_PRINT);
            return;
        }
        if(empty(@$szektorutca[0]) || empty(@$szektorutca[1])){
            $data["code"] = 0;
            $data["modal"]["title"] = "Hiányzó adat";
            $data["modal"]["text"] = "Az utca név megadása kötelező! Kérlek pótold a hiányosságokat!";
            print json_encode($data, JSON_PRETTY_PRINT);
            return;
        }
        if(empty($felev)){
            $data["code"] = 0;
            $data["modal"]["title"] = "Hiányzó adat";
            $data["modal"]["text"] = "A kezelni kívánt félév megadása kötelező! Kérlek pótold a hiányosságokat!";
            print json_encode($data, JSON_PRETTY_PRINT);
            return;
        }

        $user = Database::select("SELECT * FROM users WHERE neptun=? AND permission=0", array($neptun));
        if(count($user)==0) {
            $data["code"] = 0;
            $data["modal"]["title"] = "Nincs találat!";
            $data["modal"]["text"] = "A bejelentkezés nem sikerült, mert nincs ilyen Neptun kód a rendszerben!";
            print json_encode($data, JSON_PRETTY_PRINT);
            return;
        }else{
            $data["code"] = 0;
            $data["modal"]["title"] = "Van találat!";
            $data["modal"]["text"] = "Utca azonosító: ".$szektorutca[0]." - ".$szektorutca[1];
            print json_encode($data, JSON_PRETTY_PRINT);
            return;
        }

        return;
    }
}