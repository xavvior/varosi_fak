<?php
class Login extends BaseModule
{
    public function __construct(){
        parent::__construct();
    }
    public function entryPoint()
    {
        $data["post"]=$_POST;
        $data["request"]=$_REQUEST;
        print json_encode($data, JSON_PRETTY_PRINT);
        return;
    }
}