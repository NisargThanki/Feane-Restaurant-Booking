<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Headers: Content-Type,Access-Control-Allow-Headers, Authorization, X-Requested-With");

include("connect.php");

    $table_title=$_REQUEST['table_title'];
    $table_capacity=$_REQUEST['table_capacity'];

    $ins="INSERT INTO restaurant_table(table_capacity,table_title) VALUES('$table_capacity','$table_title')";
    $ex=mysqli_query($conn,$ins);

    
 if($ex)
 {
     $res=["msg"=>"Successfull Table added"];
     echo json_encode($res);
 }
 else
 {
     $res=["msg"=>"Try Again"];
     echo json_encode($res);
 }


?>