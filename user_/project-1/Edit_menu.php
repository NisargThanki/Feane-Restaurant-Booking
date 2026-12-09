    <?php
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Headers: access");
    header("Access-Control-Allow-Methods: POST");
    header("Content-Type: application/json; charset=UTF-8");
    header("Access-Control-Allow-Headers: Content-Type,Access-Control-Allow-Headers, Authorization, X-Requested-With");

    include("connect.php");

    $show='SELECT * FROM menu JOIN category ON menu.cat_id = category.cat_id';
    $ex=mysqli_query($conn,$show);
            
    $json_array = array();
    if ($ex) {
        while ($row = mysqli_fetch_assoc($ex)) {
            $json_array[] = $row;
        }
        echo json_encode($json_array);
    } else {
        $result = ["msg" => "Try Again"];
        echo json_encode($result); 
    }                   

    ?>