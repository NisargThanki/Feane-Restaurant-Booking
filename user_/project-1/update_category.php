<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Headers: Content-Type,Access-Control-Allow-Headers, Authorization, X-Requested-With");

include("connect.php");


$obj=json_decode(file_get_contents("php://input"));

$id=$obj->cat_id;
$cat=$obj->cat_name;
  
$up = "update category set cat_name='$cat' where cat_id='$id'";

$ex=mysqli_query($conn,$up);


 if($ex)
 {
     $res=["result"=>"Successfull category added"];
     echo json_encode($res);
 }
 else
 {
     $res=["result"=>"Try Again"];
     echo json_encode($res);
 }


?>