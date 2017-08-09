<?php
class Version extends BaseModule
{
    public function __construct(){
        parent::__construct();
    }
    public function entryPoint()
    {
        $data = VERSION;
        print json_encode($data, JSON_PRETTY_PRINT);
        return;
    }
}