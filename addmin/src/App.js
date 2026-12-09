import { Route, Routes, useLocation } from "react-router-dom";
import Sign_in from "./Component/Sign_in";
import Manage_category from "./Component/Manage_category";
import Table from "./Component/Table";
import Menu from "./Component/Menu";
import User_manage from "./Component/User_manage";
import Oder_manage from "./Component/Order_manage";
import Profile from "./Component/Profile";
import Edit_category from "./Component/Edit_category";

import Dashbord from "./Component/Dashbord";
import Edit_menu from "./Component/Edit_menu";
import Edit_table from "./Component/Edit_table";
import User_table from "./Component/User_table";

function App() {
  const Location= useLocation()
  return (
    <>
    <Routes>
  
    <Route path="/" element={<Sign_in/>} />
    <Route path="/dashboard" element={<Dashbord/>}>
    <Route path="category" element={<Manage_category/>}/>
    <Route path="table" element={<Table></Table>}/> 
    <Route path="menu" element={<Menu></Menu>}/>
    <Route  path="profile" element={<Profile></Profile>} />
    <Route path="user_manage" element={<User_manage></User_manage>}/>
    <Route path="order" element={<Oder_manage></Oder_manage>}/>
    <Route path="edit_category" element={<Edit_category></Edit_category>}></Route>
    <Route path="edit_menu" element={<Edit_menu></Edit_menu>}></Route>
    <Route path="edit_table" element={<Edit_table></Edit_table>}></Route>
    <Route path="user_table" element={<User_table></User_table>}></Route>
    </Route>
         </Routes>
    </>
  );
}

export default App;
