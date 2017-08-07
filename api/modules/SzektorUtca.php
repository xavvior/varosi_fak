<?php

/**
 * Created by PhpStorm.
 * User: xavvi
 * Date: 2017. 08. 07.
 * Time: 12:39
 */
class SzektorUtca extends BaseModule
{
    public function __construct(){
        parent::__construct();
    }
    public function entryPoint()
    {
        $list = Database::select("SELECT * FROM utcak ORDER BY utca_nev ASC");
        print json_encode($list, JSON_PRETTY_PRINT);
        return;
    }
}