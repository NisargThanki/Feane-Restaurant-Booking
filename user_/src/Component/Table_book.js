import React, { useEffect, useState } from 'react'
import Book_ from './Book_'
import Nav_bar from './Nav_bar'
import Footer from './Footer'
import axios from 'axios'
import { useForm } from 'react-hook-form'
import { ReactSession } from 'react-client-session';
ReactSession.setStoreType("sessionStorage");
function Table_book() {
  const [table, setTable] = useState([])
  const [tableId, setID] = useState([])
  const [tableTitle, setTitle] = useState([])
  const [UserId, setUser] = useState([])
  const [status, Setstatus] = useState([])
  const [check, setCheck] = useState(false);
  const { register, handleSubmit, reset } = useForm()
  const fetch = async () => {
    const res = await axios.post('http://localhost/project-1/show_table.php');
    console.log(res.data)
    setTable(res.data)
  }

  useEffect(() => {
    fetch()
    checkUser();
  }, [])
  let user = false
  /* const check=()=>{
if(sessionStorage.getItem('userid')!=null)
 {
   user=true
 }
   }
 */

  const getValue = (id, table_status, table_title) => {
    setID(id)
    setTitle(table_title)
    Setstatus(table_status)
    const user_id = JSON.parse(sessionStorage.getItem('__react_session__'))?.userid;
    setUser(user_id);
  }
  const username = ReactSession.get('userid');
  const User = { use: username }

  const checkUser = async () => {
    const res = await axios.post('http://localhost/project-1/check_user.php', JSON.stringify(User))
    //console.log(res.data["msg"])
    setCheck(res.data["msg"])
    //console.log(res.data["msg"])
  }

  const getdata = async (data) => {
    const formdata = new FormData();

    formdata.append('table_date', data.table_date);
    formdata.append('table_time', data.table_time);
    formdata.append('table_id', tableId); // This is the booked table's ID
    formdata.append('user_id', UserId);

    console.log('Table ID being booked:', tableId); // Log the table ID being booked





    try {


      const res = await axios.post('http://localhost/project-1/Set_table.php', formdata);
      if (res.data.msg === 'Successfull Table booked') { // Assuming the response has a 'msg' field indicating success
        console.log(`Table ID ${tableId} has been successfully booked.`);
        ReactSession.setStoreType("sessionStorage");
        ReactSession.set("tableID", tableId);
        ReactSession.set("tabletitle", tableTitle);
        ReactSession.set("tablestatus", status);


      } else {
        console.log('Booking failed:', res.data.msg);
      }
      alert(res.data.msg);
    }


    catch (error) {
      console.error('Error booking the table:', error);
    }
  };

  return (
    <>
      <body className="sub_page">
        <Nav_bar></Nav_bar>
        <section className="food_section layout_padding-bottom">
          <div className="container">

            <section className="container-fluid my-4">
              <section className="row">
                <section className="col-md-12">
                  <table className="table table-hover">
                    <thead className="thead-dark">
                      <tr>
                        <th scope="col">Table-Name</th>
                        <th scope="col">Table-capacity</th>
                        <th scope="col">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {
                        table.map((v, k) => {
                          return (

                            <tr key={k}>
                              <td>{v.table_title}</td>
                              <td>{v.table_capacity}</td>

                              {
                                check ?<td>
                                  <button
                                   className={v.table_status=="booked" ? "btn btn-danger disabled" : "btn btn-success disabled"}
                                    onClick={() => getValue(v.table_id, v.table_status, v.table_title)}
                                    data-bs-toggle="modal"
                                    data-bs-target="#box"
                                  >
                                    {v.table_status}
                                  </button>
                                </td>:
                                <td>
                                <button
                                  className={v.table_status=="booked" ? "btn btn-danger" : "btn btn-success"}
                                  onClick={() => getValue(v.table_id, v.table_status, v.table_title)}
                                  data-bs-toggle="modal"
                                  data-bs-target="#box"
                                >
                                  {v.table_status}
                                </button>
                              </td>


}
                              

                            </tr>
                          )

                        })
                      }
                      <section className="modal fade" id="box" data-bs-backdrop="static">
                        <section className="modal-dialog">
                          <section className="modal-content">
                            <div>
                              <section className="modal-header bg-dark text-white">
                                Update Category
                                <button className="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                              </section>

                              <section className="modal-body">
                                <form method="post" onSubmit={handleSubmit(getdata)} >
                                  <div className="mb-3">
                                    <input type="date" {...register('table_date', { required: true })} className="form-control" placeholder="Enter category name" />
                                  </div>
                                  <div className="mb-3">
                                    <input type="time" {...register('table_time', { required: true })} className="form-control" placeholder="Enter category name" />
                                  </div>
                                  <div className="text-center" >
                                    <button type="submit" className="btn btn-primary" data-bs-dismiss="modal">BOOK</button>
                                  </div>
                                </form>
                              </section>
                            </div>
                          </section>
                        </section>
                      </section>
                    </tbody>
                  </table>
                </section>
              </section>

            </section>

          </div>
        </section>

      </body>



    </>
  )
}

export default Table_book