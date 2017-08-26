<?php

class Rogzites extends BaseModule
{
    public function __construct()
    {
        parent::__construct();
    }

    public function entryPoint()
    {
        $input = json_decode(file_get_contents('php://input'), true);

        $fp = fopen('DATA.json', 'w');
        fwrite($fp, json_encode($input));
        fclose($fp);

        $authData = array(@$input["auth_token"], @$input["neptun"], @$input["szektor"], @$input["utca"], @$input["felev"]);
        $checkAuth = Database::select("SELECT * FROM authentication WHERE auth_token=? AND neptun_kod=? AND szektor_id=? AND utca_id=? AND felev=?", $authData);
        if (count($checkAuth) == 0) {
            $data["status"] = 0;
            $data["message"] = "A hitelesítés nem sikerült!";
        } else {
            $sfelev = Database::select("SELECT * FROM felevek WHERE felev = ?", array($input["felev"]))[0];
            if ($sfelev["active"] == 0) {
                $data["status"] = 2;
                $data["message"] = "A kiválasztott félév " . $sfelev["felev"] . " inaktív állapotban van, így adatot rá felvinni, módosítani nem lehet!";
            } else {
                $data["status"] = 1;
                $ctime = time();
                if (isset($_GET["bekuld"])) {

                    $image1B64 = $input["image1b64"];
                    $image2B64 = $input["image2b64"];
                    unset($input["image1b64"]);
                    unset($input["image2b64"]);

                    $json = json_encode($input, JSON_PRETTY_PRINT);
                    $darab = (Database::select("SELECT COUNT(*) AS db FROM fa_rogzitesek WHERE szektor_id=? AND utca_id=? AND felev=?", array($input["szektor"], $input["utca"], $input["felev"]))[0]["db"]) + 1;
                    if ($darab < 10) {
                        $darab = "00" . $darab;
                    } else if ($darab < 100) {
                        $darab = "0" . $darab;
                    }
                    $tdb = Database::$db;
                    $bps = $tdb->prepare("INSERT INTO `fa_rogzitesek` (`neptun_kod`, `szektor_id`, `utca_id`, `felev`, `fa_egyedi_id`, `created_by`, `json`, `image1`, `image2`) VALUES (:neptun, :szektor, :utca, :felev, :fid, :created, :json, :image1, :image2)");
                    $bps->bindParam(":neptun", $input["neptun"]);
                    $bps->bindParam(":szektor", $input["szektor"]);
                    $bps->bindParam(":utca", $input["utca"]);
                    $bps->bindParam(":felev", $input["felev"]);
                    $bps->bindParam(":created", $ctime);
                    $bps->bindParam(":fid", $darab);
                    $bps->bindParam(":json", $json);
                    $bps->bindParam(":image1", $image1B64);
                    $bps->bindParam(":image2", $image2B64);
                    $bps->execute();
                    $data["sorszam"] = $input["szektor"] . $input["utca"] . $darab;

                    $this->base64_to_jpeg($data["sorszam"], 1, $image1B64);
                    $this->base64_to_jpeg($data["sorszam"], 2, $image2B64);
                }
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

    private function base64_to_jpeg($sorszam, $iid, $base64_string) {
        $fname = "images/".$sorszam."_".$iid.".jpeg";
        unlink($fname);
        if(!empty($base64_string) && $base64_string != null) {
            // open the output file for writing
            $ifp = fopen($fname, 'wb');

            // split the string on commas
            // $data[ 0 ] == "data:image/png;base64"
            // $data[ 1 ] == <actual base64 string>
            $data = explode(',', $base64_string);

            // we could add validation here with ensuring count( $data ) > 1
            fwrite($ifp, base64_decode($data[1]));

            // clean up the file resource
            fclose($ifp);
        }
    }
}