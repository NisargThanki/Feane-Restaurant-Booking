<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Headers: Content-Type,Access-Control-Allow-Headers, Authorization, X-Requested-With");

include("connect.php");

$cid=$_POST['cat_id'];
$nm = $_POST['menu_name'];
$price = $_POST['menu_price'];
$dis=$_POST['menu_dis'];
$img = $_FILES['menu_img']['name'];
$tmp_img = $_FILES['menu_img']['tmp_name'];

    

$ins="insert into menu(menu_dis,menu_name,menu_price,menu_img,cat_id) values('$dis','$nm','$price','$img','$cid')";

$ex=mysqli_query($conn,$ins);

if($ex)
{
    move_uploaded_file($tmp_img, "Upload/".$img);
    $res=["msg"=>"Successfull Menu added"];
    echo json_encode($res);
}
else
{
    $res=["msg"=>"Try Again"];
    echo json_encode($res);
}   

?>