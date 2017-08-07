<?php
class Login extends BaseModule
{
    public function __construct(){
        parent::__construct();
    }
    public function entryPoint()
    {
        $neptun = strtoupper(@$_POST["neptun"]);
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

        $kdata = array($neptun, $szektorutca[0], $szektorutca[1], $felev);
        $kapcsolat = Database::select("SELECT * FROM users_utcak WHERE UPPER(neptun_kod)=UPPER(?) AND szektor_id=? AND utca_id=? AND felev=?", $kdata);
        if(count($kapcsolat)==0) {
            $data["code"] = 0;
            $data["modal"]["title"] = "Sikertelen belépés!";
            $data["modal"]["text"] = $neptun.$szektorutca[0].$szektorutca[1].$felev."A belépés nem sikerült, mert ezekkel az adatokkal (félév, utca, neptun kód) nincs bejegyezve az alkalmazás használatára. Amennyiben biztos, hogy helyesek az adatok, vegye fel a kapcsolatot a Kurzus oktatóival.";
            print json_encode($data, JSON_PRETTY_PRINT);
        }else{
            $udata = Database::select("SELECT * FROM users WHERE UPPER(neptun)=UPPER(?)", array($neptun))[0];
            $data["neptun"] = $neptun;
            $data["szektor"] = $szektorutca[0];
            $data["utca"] = $szektorutca[1];
            $data["felev"] = $felev;
            if(empty($udata["nev"]) || empty($udata["email"])){
                $data["code"] = 2;
                $data["modal"]["title"] = "Kedves Hallgató!";
                $data["modal"]["text"] = "Az alkalmazás használatához kérjük adja meg a valódi nevét és egy olyan e-mail címet, amit használ. Fontos, hogy azt a nevet használja, ami a Neptunba is szerepel!";
                print json_encode($data, JSON_PRETTY_PRINT);
            }else{
                $data["code"] = 1;
                $data["modal"]["title"] = "Köszöntjük";
                $data["modal"]["text"] = "";
                print json_encode($data, JSON_PRETTY_PRINT);
            }
        }
        return;
    }
}