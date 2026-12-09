import React, { useEffect, useState } from 'react';
import Nav_bar from './Nav_bar';
import axios from 'axios';
import { ReactSession } from 'react-client-session';
import toast from 'react-hot-toast';
function Cart() {
  const [order, seTorder] = useState([])
  const [menuName, setmenuName] = useState([])
  const [time, setTime] = useState([]);
  const [date, setDate] = useState([]);
  const [tablename, setTablename] = useState([]);
  const [user_menu, setmenu] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [total, setTotal] = useState(0);
  const [order_total, setOrderTotal] = useState([])
  const getdata = async () => {
    let menu = JSON.parse(sessionStorage.getItem('menu_id'));
    if (menu == null) {
      console.log('menu is nullllllllll');
    }
    else {
      const res = await axios.post('http://localhost/project-1/cart.php', { data: menu });

      setmenu(res.data);
      initializeQuantities(res.data);
    }
  };

  const initializeQuantities = (menuItems) => {
    const initialQuantities = {};
    let initialTotal = 0;
    menuItems.forEach(item => {
      initialQuantities[item.menu_id] = 1; // Initialize quantity as 1
      initialTotal += parseFloat(item.menu_price); // Initialize total with the price of all items
    });
    setQuantities(initialQuantities);
    setTotal(initialTotal);
  };

  //get user oder info
  const user=ReactSession.get('userid')
  console.log(user)


 const getUserdata = async () => {

    const res = await axios.post('http://localhost/project-1/Show_user_order.php',{
      user_name: user
    });
    console.log(res.data[0]);
                      seTorder(res.data[0]);


    setmenuName(res.data[1])
    setTablename(res.data[2])
    setTime(res.data[5])
    setDate(res.data[5])
    setOrderTotal(res.data[4])
  }
  

  
  useEffect(() => {
    if(user)
    {
      getdata();
      getUserdata();
    }
  }, [user]);

  const increment = (id, price) => {
    const newQuantities = { ...quantities };
    newQuantities[id] += 1;
    setQuantities(newQuantities);
    setTotal(total + parseFloat(price));
  };

  const decrement = (id, price) => {
    const newQuantities = { ...quantities };

    if (newQuantities[id] > 1) {
      newQuantities[id] -= 1;
      setQuantities(newQuantities);
      setTotal(total - parseFloat(price));
    } else {

      const newMenu = user_menu.filter(item => item.menu_id !== id);
      setmenu(newMenu);


      delete newQuantities[id];
      setQuantities(newQuantities);


      setTotal(total - parseFloat(price));

      let storedIds = JSON.parse(sessionStorage.getItem('menu_id'));

      if (Array.isArray(storedIds)) {
        storedIds = storedIds.filter(menuId => menuId !== id);
        sessionStorage.setItem('menu_id', JSON.stringify(storedIds));
        toast.error('item removed successfully')
      }
    }
  };

  let tableid = ReactSession.get('tableID');



  const show = async () => {
    let menuIds = []
    let quantitiesArr = [];
    try {
      for (let i = 0; i < user_menu.length; i++) {
        const menu_id = user_menu[i].menu_id;
        menuIds.push(menu_id)
        quantitiesArr.push(quantities[menu_id]);

      }
      let menuIdString = menuIds.toString()
      let quantitiesString = quantitiesArr.toString();
      const itemData = {
        menu_id: menuIdString,
        quantities: quantitiesString,
        user_id: ReactSession.get('userid'),
        table_id: ReactSession.get('tableID'),
        status: 'Pending',
        total: total
      };
      // console.log(itemData)  

      const res = await axios.post('http://localhost/project-1/User_order.php', JSON.stringify(itemData));
      (res.data["msg"] === "Successfully added user order") ? toast.success(res.data["msg"]) : toast.error(res.data["msg"]);



    } catch (error) {
      console.error('Error placing order:', error);

    }
  };


  return (
    <>
      <body className="sub_page">
        <Nav_bar />
        <section className="food_section layout_padding-bottom">
          <div className="container">

            <section className="container-fluid my-4">
              <section className="row">
                <section className="col-md-12">
                  <table className="table table-hover">
                    <thead className="thead-dark">
                      <tr>
                        <th scope="col">Menu Name</th>
                        <th scope="col">Image</th>
                        <th scope="col">About</th>
                        <th scope="col">Price</th>
                        <th scope="col">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {user_menu.map((v, k) => (
                        <tr key={v.menu_id}>
                          <td >{v.menu_name}</td>
                          <td>
                            <img
                              src={`http://localhost/project-1/Upload/${v.menu_img}`}
                              className="menu-img"
                              alt={v.menu_name}
                            />
                          </td>
                          <td>
                            <textarea
                              className="form-control"
                              readOnly
                              style={{ height: '150px' }}
                            >
                              {v.menu_dis}
                            </textarea>
                          </td>
                          <td>{v.menu_price}</td>
                          <td style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <button className="btn btn-danger" onClick={() => decrement(v.menu_id, v.menu_price)}>-</button>
                            {quantities[v.menu_id]}
                            <button className="btn btn-success" onClick={() => increment(v.menu_id, v.menu_price)}>+</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </section>
              </section>
              <section className="row">
                <section className="col-md-12">
                  <table className="table table-hover">
                    <thead className="thead-dark">
                      <tr>
                        <th scope="col">Total</th>
                        <th scope="col">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>{total}</td>

                        <td>
                          {
                            tableid ? (<button className="btn btn-warning" onClick={show} >Order Place</button>) : (<button className="btn btn-warning" onClick={() => alert('first book table')} >Order Place</button>)

                          }
                        </td>
                      </tr>
                    </tbody>
                  </table>

                </section>
              </section>



              <section className="row mt-3">
                <section className="col-md-12">

                  <h3 className='text-center fw-bolder'>Order History</h3>
                  <table className="table table-hover">
                    <thead className="thead-dark">
                      <tr>
                        <th scope="col">Menu-name </th>
                        <th scope="col">Table-name</th>
                        <th scope="col">Time</th>
                        <th scope="col">Date</th>
                        <th scope="col">Total-amount</th>
                        <th scope="col">status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {
                        order.map((v, k) => {
                          // Split the menu_book_id into an array of IDs
                          const menuIds = v.menu_book_id.split(',');

                          // Map over the menuIds and find the corresponding menu_name
                          const menuNames = menuIds.map(id => {
                            const menu = menuName[0].find(m => m.menu_id === id); // Assuming menuName[0] contains the menu details
                            return menu ? menu.menu_name : "Menu not found";
                          });


                          const tableid = v.table_id.split(',');

                          // Map over the tableid and find the corresponding menu_name
                          const TableNames = tableid.map(id => {
                            const table = tablename.find(m => m.table_id == id); // Assuming menuName[0] contains the menu details
                            return table ? table.table_title : "table not found";





                          });
                          const time_id = v.user_id.split(',');
                          const FinalTime = time_id.map(id => {
                            const time_ = time.find(m => m.user_id == id);
                            return time_ ? time_.Time : "Time not found"; // Fetch the 'Time' property instead of 'total'
                          });


                          const date_id = v.user_id.split(',');
                          const Finaldate = date_id.map(id => {
                            const date_ = date.find(m => m.user_id == id);
                            return date_ ? date_.Date : "Date not found"; // Fetch the 'Time' property instead of 'total'
                          });



                          const totalid = v.user_id.split(',');
                          const Finaltotal = totalid.map(id => {
                            const tol = order_total.find(m => m.user_id == id); // Assuming menuName[0] contains the menu details
                            return tol ? tol.total : "total not found";

                          });







                          let quantities = v.menu_quantity.split(',');
                          return (
                            <tr key={k + 1}>



                              <td>

                                {menuNames.map((name, index) => (
                                  <tr>
                                    <td>
                                      <span key={index}>
                                        {name} (Quantity: {quantities[index] !== undefined && quantities[index] !== '' ? quantities[index] : 'N/A'})
                                        {index < menuNames.length - 1 && ', '}
                                      </span>

                                    </td>
                                  </tr>
                                ))}
                              </td> {/* Join menu names with commas */}

                              <td>
                                {TableNames.map((name, index) => (

                                  <span key={index}>
                                    {name}
                                  </span>

                                ))}
                              </td>
                              <td>
                                {FinalTime.map((name, index) => (

                                  <span key={index}>
                                    {name}
                                  </span>

                                ))}
                              </td>
                              <td>
                                {Finaldate.map((name, index) => (

                                  <span key={index}>
                                    {name}
                                  </span>

                                ))}
                              </td>

                              <td>
                                {Finaltotal.map((name, index) => (

                                  <span key={index}>
                                    {name}
                                  </span>

                                ))}
                              </td>
                              <td>
                                <span
                                
                                className={v.order_status === "Pending" ? "btn btn-danger" : "btn btn-success"}
>{v.order_status}</span>
                              </td>
                            </tr>
                          );
                        })
                      }
                    </tbody>
                  </table>

                </section>
              </section>
            </section>

          </div>
        </section>
      </body>
    </>
  );
}

export default Cart;
