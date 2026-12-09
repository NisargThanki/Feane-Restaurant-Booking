<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Headers: Content-Type,Access-Control-Allow-Headers, Authorization, X-Requested-With");
include("connect.php");
$data = json_decode(file_get_contents("php://input"));  // Decode the JSON data into an array

$user = $data->user_name; 
$show="SELECT * FROM  user_order where user_id=$user"; 
$ex = mysqli_query($conn, $show);



$showTableName="SELECT table_title,table_id  FROM restaurant_table"; 
$ex2 = mysqli_query($conn, $showTableName);

// getting order
$test=[];
if ($ex) {
    while ($row = mysqli_fetch_assoc($ex)) {
        $json_array[] = $row;
    }
    //for menu name
for($i=0;$i<count($json_array);$i++)
{
    array_push($test,explode(",",$json_array[$i]["menu_book_id"]));
     
}
 //for user name
$UserID=[];
for($i=0;$i<count($json_array);$i++)
{
    array_push($UserID,$json_array[$i]["user_id"]);
     
}
$finalUser=[];
for($i=0;$i<count($test);$i++)
{
        
    $userid=$UserID[$i];
        $data_2 = "SELECT user_name,user_id FROM sign_up WHERE user_id='$userid'";
        $ex4 = mysqli_query($conn, $data_2);
        while ($row=mysqli_fetch_assoc($ex4))
        {
            $finalUser[]= $row;
     
        } 
}
//for total
$total=[];

for($i=0;$i<count($json_array);$i++)
{
    array_push($total,$json_array[$i]["user_id"]);
     
}
$finaltotal=[];
for($i=0;$i<count($test);$i++)
{
        
    $totalid=$total[$i];
        $data_3 = "SELECT total,user_id FROM user_order WHERE user_id='$totalid'";
        $ex5 = mysqli_query($conn, $data_3);
        while ($row=mysqli_fetch_assoc($ex5))
        {
            $finaltotal[]= $row;
     
        } 
}

//for time and date 

$Time_date=[];

for($i=0;$i<count($json_array);$i++)
{
    array_push($Time_date,$json_array[$i]["user_id"]);
     
}

$finalTime_date=[];
for($i=0;$i<count($test);$i++)
{
        
    $TIME_DATE_ID=$Time_date[$i];
        $data_4 = "SELECT user_id,Time,Date FROM table_book WHERE user_id='$TIME_DATE_ID'";
        $ex6 = mysqli_query($conn, $data_4);
        while ($row=mysqli_fetch_assoc($ex6))
        {
            $finalTime_date[]= $row;
     
        } 
}
$TBid=[];
// for table name
for($i=0;$i<count($json_array);$i++)
{
    array_push($TBid,$json_array[$i]["table_id"]);
     
}
$finalTable=[];
for($i=0;$i<count($test);$i++)
{
        
    $Tableid=$TBid[$i];
        $data_1 = "SELECT table_title,table_id   FROM restaurant_table  WHERE table_id='$Tableid'";
        $ex2 = mysqli_query($conn, $data_1);
        while ($row=mysqli_fetch_assoc($ex2))
        {
            $finalTable[]= $row;
     
        }
    
       
    
    
       
    
}


$final=[];
for($i=0;$i<count($test);$i++)
{
    $semifinal=[];
    for($j=0;$j<count($test[$i]);$j++)
    {
        
    $menuid=$test[$i][$j];
        $data = "SELECT menu_name, menu_id   FROM menu WHERE menu_id=$menuid";
        $ex1 = mysqli_query($conn, $data);
        while ($row=mysqli_fetch_assoc($ex1))
        {
            $semifinal[]= $row;
     
        }
    
       
    }
    array_push($final,$semifinal);
       
    $semifinal=[];
}

   echo json_encode(array($json_array,$final,$finalTable,$finalUser,$finaltotal,$finalTime_date));
    
} else {
    $result = ["msg" => "Try Again"];
    echo json_encode($result);
}     
?>