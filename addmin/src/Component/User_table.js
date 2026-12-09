import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'

function User_table() {
  const [edit, setEdit] = useState(null);
  const [table, setTable] = useState([]);
  const [tablename, setName] = useState([]);
  const [filteredTitles, setFilteredTitles] = useState([]);
  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      table_date: '',
      table_time: '',
      table_capacity: '',
      table_title: ''
    }
  });

  useEffect(() => {
    fetchTableData();
    Fetchdata()
  }, []);

  useEffect(() => {
    if (edit) {
      reset({
        table_date: edit.Date,
        table_time: edit.Time
      });
    }
  }, [edit, reset]);

  const fetchTableData = async () => {
    const res = await axios.get('http://localhost/project-1/Show_book_table.php');
    setTable(res.data);
  };

  const Fetchdata = async () => {

    const res = await axios.get('http://localhost/project-1/show_table.php')
    setName(res.data)
  }

  const showval = (booking_id) => {
    const selectedBooking = table.find(v => v.booking_id === booking_id);
    setEdit(selectedBooking);
  };

  const handleCapacityChange = (e) => {
    const selectedCapacity = e.target.value;
    const filtered = tablename.filter(v => v.table_capacity === selectedCapacity);
    setFilteredTitles(filtered);  
  };

    const TableStatus=async(book_id,currentStatus,table_id)=>{
      const up={id:book_id,status:currentStatus,table:table_id}
      const res = await axios.post('http://localhost/project-1/book_status.php',JSON.stringify(up));
     fetchTableData()
     
     
     
    }
  const getval = async (data) => {

    const formdata = new FormData();
    formdata.append('table_date', data.table_date)
    formdata.append('table_time', data.table_time)
    formdata.append('table_capacity', data.table_capacity)
    formdata.append('table_name', data.table_name)
    formdata.append('booking_id',edit)
    const res = await axios.post('http://localhost/project-1/Update_book_table.php', formdata)
    alert(res.data["msg"])

  };

  const delval = async (data) => {
    const del = { did: data }
    const res = await axios.post('http://localhost/project-1/delete_book_table.php', JSON.stringify(del));
    alert(res.data["msg"]);
    fetchTableData()
  }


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
                <table className="table table-hover table-striped table-bordered border border-1">
                  <thead className="table-dark">
                    <tr>

                      <th scope="col">Book-id</th>
                      <th scope="col">user-id</th>
                      <th scope="col">Table-id</th>
                      <th scope="col">Time</th>
                      <th scope="col">Date</th>
                      <th scope="col">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {
                      table.map((v, k) => {
                        return (
                          <tr key={k}>
                            <td>{v.booking_id}</td>
                            <td>{v.user_id}</td>
                            <td>{v.table_id}</td>
                            <td>{v.Time}</td>
                            <td>{v.Date}</td>
                            <td>
                              <button className={`btn btn-sm ${v.table_status == 'unbooked' ? 'btn-success' : 'btn-danger'} ms-2`} onClick={()=>TableStatus(v.booking_id,v.table_status,v.table_id)}>
                              {v.table_status == 'unbooked' ? 'unbooked' : 'booked'}          
                              </button>
                              <button className='btn btn-success ms-3' data-bs-toggle="modal" data-bs-target="#box" onClick={() => showval(v.booking_id)}>Edit</button>
                              <button className='btn btn-success ms-3' onClick={() => delval(v.booking_id)}>Delete</button>
                            </td>
                          </tr>
                        )
                      })
                    }
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
        <div className="modal fade" id="box" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="exampleModalLabel">Edit Menu Item</h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <form method='post' onSubmit={handleSubmit(getval)} >
                <div className="modal-body">

                  <table className="table table-bordered table-striped table-hover table-danger">

                    <tbody>
                      <tr>
                        <th scope="row" className="align-middle text-end">table-capacity</th>
                        <td>
                          <div className="form-group">
                            <label > select sitting</label>
                            <select
                              className="form-control"
                              {...register('table_capacity', { required: true })}
                              onChange={handleCapacityChange} // Add change handler
                            >
                              <option value="">Select Capacity</option>
                              {Array.from(new Set(tablename.map(v => v.table_capacity))).map((capacity, k) => (
                                <option key={k} value={capacity}>{capacity}</option>
                              ))}
                            </select>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" className="align-middle text-end">table-name</th>
                        <td>
                          {
                            <td>
                              <div className="form-group">
                                <label > select table</label>
                                <select
                                  className="form-control"
                                  {...register('table_name', { required: true })}
                                >
                                  {filteredTitles.map((v, k) => (
                                    <option key={k} value={v.table_id}>{v.table_title}</option>
                                  ))}
                                </select>
                              </div>
                            </td>
                          }
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" className="align-middle text-end">Date</th>
                        <td>
                          <input type="date" {...register('table_date', { required: true })} className="form-control" placeholder="Time" />
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" className="align-middle text-end">Time</th>
                        <td>
                          <input type="time" {...register('table_time', { required: true })} className="form-control" placeholder="Date" />
                        </td>
                      </tr>

                    </tbody>

                  </table>

                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        <button  type="submit" className="btn btn-primary"  >Save changes</button>
                </div>
              </form>
            </div>
          </div>

        </div>
      </main>
    </>
  )
}

export default User_table