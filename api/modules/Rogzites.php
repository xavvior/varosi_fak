<?php

class Rogzites extends BaseModule
{
    public function __construct()
    {
        parent::__construct();
    }

    public function entryPoint()
    {
        //$input = json_decode(file_get_contents('php://input'), true);

        $fp = fopen('DATA.json', 'w');
        //fwrite($fp, json_encode(file_get_contents('php://input')));
        fwrite($fp, json_encode($_REQUEST));
        //fwrite($fp, json_encode($_POST));
        fclose($fp);
        //var_dump($_POST);
        //$input = json_decode(file_get_contents('php://input'), true);
        //print json_encode($input, JSON_PRETTY_PRINT);
        die;

        $data["adathalmaz"] = $adathalmaz;
        $authData = array(@$_POST["auth_token"], @$_POST["neptun"], @$_POST["szektor"], @$_POST["utca"], @$_POST["felev"]);
        $checkAuth = Database::select("SELECT * FROM authentication WHERE auth_token=? AND neptun_kod=? AND szektor_id=? AND utca_id=? AND felev=?", $authData);
        if (count($checkAuth) == 0) {
            $data["status"] = 0;
        } else {
            $data["status"] = 1;
            $ctime = time();
            if (isset($_GET["bekuld"])) {
                $dataset = $_POST;
                $tdb = Database::$db;
                $bps = $tdb->prepare("INSERT INTO `fa_rogzitesek` (`neptun_kod`, `szektor_id`, `utca_id`, `felev`, `fa_egyedi_id`, `created_by`, `json`) VALUES (:neptun, :szektor, :utca, :felev, :fid, :created, :json)");
                $bps->bindParam(":neptun", @$_POST["neptun"]);
                $bps->bindParam(":szektor", @$_POST["szektor"]);
                $bps->bindParam(":utca", @$_POST["utca"]);
                $bps->bindParam(":felev", @$_POST["felev"]);
                $bps->bindParam(":created", $ctime);
                $bps->bindParam(":fid", (Database::select("SELECT COUNT(*) AS db FROM fa_rogzitesek WHERE szektor_id=? AND utca_id=? AND felev=?", array(@$_POST["szektor"], @$_POST["utca"], @$_POST["felev"]))[0]["db"]) + 1);
                $bps->bindParam(":json", json_encode($dataset));
                $bps->execute();
            }
        }
        print json_encode($data);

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