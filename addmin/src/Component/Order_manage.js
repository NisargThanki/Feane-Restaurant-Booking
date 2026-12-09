import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Oder_manage() {

  const [order, seTorder] = useState([])
  const [menuName, setmenuName] = useState([])
  const [tablename, setTablename] = useState([]);
  const [username, setUsername] = useState([]);
  const [time, setTime] = useState([]);
  const [date, setDate] = useState([]);
  const [total, setTotal] = useState([])
  const fetch = async () => {
    const res = await axios.get('http://localhost/project-1/Show_order.php')
    seTorder(res.data[0])
    setmenuName(res.data[1])
    setUsername(res.data[3])

    //console.log(res.data[5])
    setDate(res.data[5])
    setTime(res.data[5])
    setTotal(res.data[4])
    //console.log(res.data[4])
    //console.log(res.data[4])
    setTablename(res.data[2])
  }
  const update = async (menu_status, user_id) => {
    const res = await axios.post('http://localhost/project-1/update_order_status.php', {

      user_id: user_id,
      menu_status: menu_status
    })
    console.log(menu_status, user_id)

window.location.reload()
  }
  useEffect(() => {

    fetch()

  }, [])
  return (
    <>
      <main className="main-content position-relative max-height-vh-100 h-100 border-radius-lg ">
        <div className="row">
          <div className="col-12">
            <div className="card my-4">
              <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
                <div className="bg-gradient-primary shadow-primary border-radius-lg pt-4 pb-3">
                  <h6 className="text-white text-capitalize ps-3">Authors table</h6>
                </div>
              </div>
              <div className="card-body px-0 pb-2">
                <div className="table-responsive p-0">
                  <table className="table table-hover table-striped table-bordered border border-1">
                    <thead className="table-dark">
                      <tr>
                        <th scope="col">order-id</th>
                        <th scope="col">user-name</th>

                        <th scope="col">menu-name</th>

                        <th scope="col">table-name</th>
                        <th scope="col">Time</th>
                        <th scope="col">Date</th>

                        <th scope="col">Total</th>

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

                          const userid = v.user_id.split(',');
                          const UserNames = userid.map(id => {
                            const user = username.find(m => m.user_id == id); // Assuming menuName[0] contains the menu details
                            return user ? user.user_name : "user not found";

                          });
                          const totalid = v.user_id.split(',');
                          const Finaltotal = totalid.map(id => {
                            const tol = total.find(m => m.user_id == id); // Assuming menuName[0] contains the menu details
                            return tol ? tol.total : "total not found";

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




                          let quantities = v.menu_quantity.split(',');
                          return (
                            <tr key={k + 1}>
                              <td>{v.order_id}</td>

                              <td>
                                {UserNames.map((name, index) => (

                                  <span key={index}>
                                    {name}
                                  </span>

                                ))}
                              </td>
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
                                <button
                                  className={v.order_status === "Pending" ? "btn btn-danger" : "btn btn-success"}
                                  onClick={() => update(v.order_status, v.user_id)}
                                >
                                  {v.order_status}
                                </button>                                </td>
                            </tr>
                          );
                        })
                      }

                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}

export default Oder_manage