<?php
class Rogzites extends BaseModule
{
    public function __construct(){
        parent::__construct();
    }
    public function entryPoint()
    {
        if($_GET["step"]==0){
            $data["auth"]  = json_decode(stripslashes($_POST['authenticate']));
            print json_encode($data);
            return;
            $numb = Database::select("SELECT * FROM fa_rogzitesek WHERE neptun_kod=? AND szektor_id=? AND utca_id=? AND felev=?", $data);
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