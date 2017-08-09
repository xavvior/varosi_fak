<?php
class Version extends BaseModule
{
    public function __construct(){
        parent::__construct();
    }
    public function entryPoint()
    {
        $data["version"] = VERSION;
        $data["maintenance"] = MAINTENANCE;
        print json_encode($data, JSON_PRETTY_PRINT);
        return;
    }
}