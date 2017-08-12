<?php
class Faklista extends BaseModule
{
    public function __construct(){
        parent::__construct();
    }
    public function entryPoint()
    {
        $list = Database::select("SELECT * FROM fa_kategoriak fakat ORDER BY fakat.id ASC");
        print json_encode($list, JSON_PRETTY_PRINT);
        return;
    }
}