<?php

class Rogzites extends BaseModule
{
    public function __construct()
    {
        parent::__construct();
    }

    public function entryPoint()
    {
        if ($_GET["step"] == 0) {
            $authData = array($_POST["auth_token"], $_POST["neptun"], $_POST["szektor"], $_POST["utca"], $_POST["felev"]);
            $checkAuth = Database::select("SELECT * FROM authentication WHERE auth_token=? AND neptun_kod=? AND szektor_id=? AND utca_id=? AND felev=?", $authData);
            if (count($checkAuth) == 0) {
                $data["status"] = 0;
            } else {
                $utcadata = array($_POST["szektor"], $_POST["utca"]);
                $data["status"] = 1;
                $data["utcanev"] = Database::select("SELECT utca_nev FROM utcak WHERE szektor_kod=? AND utca_kod=?", $utcadata)[0]["utca_nev"];
            }
            print json_encode($data);
            return;
        }
        if (isset($_GET["bekuld"])) {
            $dataset = $_POST;
            print json_encode($dataset);
        }

        /*$dataset = array();
        $tdb = Database::$db;
        $bps = $tdb->prepare("UPDATE `users` SET nev = :nev, email = :email WHERE neptun=:neptun");
        $bps->bindParam(":nev", $name);
        $bps->bindParam(":email", $email);
        $bps->bindParam(":neptun", $neptun);
        $bps->execute();

        //INSERT INTO `fa_rogzitesek` (`neptun_kod`, `szektor_id`, `utca_id`, `felev`, `fa_fajta`) VALUES ('K7R960', '21', '002', '2017-2018/1', '123')
        print json_encode($dataset, JSON_PRETTY_PRINT);
        return;
        */
    }
}