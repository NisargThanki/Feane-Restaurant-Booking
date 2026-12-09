import { Route, Routes } from "react-router-dom";
import Dash_bord from "./Component/Dash_bord";
import User_menu from "./Component/User_menu";
import Site_about from "./Component/Site_about";
import Table_book from "./Component/Table_book";
import Sign_up from "./Component/Sign_up";
import Sign_in from "./Component/Sign_in";
import Cart from "./Component/Cart";
import './App.css';
import Footer from "./Component/Footer";
function App() {
  return (
    <>
      <Routes>
        
        <Route path="/" element={<Dash_bord />}> </Route>
        <Route path="/menu" element={<User_menu></User_menu>}></Route>
        <Route path="/table_book" element={<Table_book></Table_book>}></Route>
        <Route path="/about" element={<Site_about></Site_about>}></Route>
        <Route path="/cart" element={<Cart/>}></Route>
        <Route path="/sign_up" element={<Sign_up></Sign_up>}></Route>
        



        <Route path="/sign_in" element={<Sign_in>
        
       
        </Sign_in>}>
        </Route>
      </Routes>
      <Footer></Footer>

    </>
  );
}

export default App;
