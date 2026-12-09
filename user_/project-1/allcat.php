<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Headers: Content-Type,Access-Control-Allow-Headers, Authorization, X-Requested-With");

include("connect.php");

$sql="SELECT * FROM category order by cat_id asc";
$result=mysqli_query($conn,$sql);
while ($row = mysqli_fetch_assoc($result)  ) 
{
   $json_array[]=$row;
}
echo json_encode($json_array);


?>