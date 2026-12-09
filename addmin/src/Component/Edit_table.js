import axios, { Axios } from 'axios'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Await } from 'react-router-dom'

function Edit_table() {

  const { register, handleSubmit, reset } = useForm()
  const [tabledata, settable] = useState([])
  const [edit, setedit] = useState({});

  const show_table = async () => {
    const res = await axios.get('http://localhost/project-1/show_table.php');
    settable(res.data)
  }


  useEffect(() => {
    show_table();
  }, [])



        const showval=(i)=>{

          const res= tabledata.find(v=> v.table_id ===i)
          setedit(res)
          reset(res)

        }

        const getval=async(frm)=>{
                const formdata = new FormData();
                  formdata.append('table_id',frm.table_id);
                  formdata.append('table_title',frm.table_title);
                  formdata.append('table_capacity',frm.table_capacity);

                  const res = await axios.post('http://restaurantes.000.pe/project-1/update_table.php',formdata)
                  alert(res.data.message)
        }

          const delval=async(table_id)=>{
        
            const del={did:table_id};
            const res= await axios.post('http://restaurantes.000.pe/project-1/delete_table.php',JSON.stringify(del))
            alert(res.data["msg"]);
            showval()
          }



  return (
    <>

      <main className="main-content position-relative max-height-vh-100 h-100 border-radius-lg bg-gradient-light">
        <div className="container-fluid py-4">
          <div className="row">
            <div className="col-12">
              <div className="card shadow-lg my-4">
                <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
                  <div className="bg-gradient-primary shadow-primary border-radius-lg pt-4 pb-3">
                    <h6 className="text-white text-capitalize ps-3">Edit-Management</h6>
                  </div>
                </div>
                <div className="card-body px-0 pb-2">
                  <section className="container">
                    <section className="row">
                      <section className="col-md-12">
                        <div className="mt-1">

                          <table className="table table-hover table-striped table-bordered border border-1">
                            <thead className="table-dark">
                              <tr>

                                <th scope="col">Table-titlte</th>
                                <th scope="col">Table-capicity</th>
                                <th scope="col">Action</th>
                              </tr>
                            </thead>
                            <tbody>
                              {
                                tabledata.map((v, k) => {

                                  return (
                                    <tr key={k}>
                                      <td>{v.table_title}</td>
                                      <td>{v.table_capacity}</td>
                                   <td><button className="btn btn-sm btn-danger me-2" onClick={()=>delval(v.table_id)} >Delete</button>   
                                      <button className="btn btn-sm btn-primary" type='submit' onClick={()=>showval(v.table_id)} data-bs-toggle="modal" data-bs-target="#box">Edit</button>
                                      </td>

                                    </tr>



                                  )

                                })


                              }
                            </tbody>
                          </table>
                        </div>
                      </section>
                    </section>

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
                                    <th scope="row" className="align-middle text-end">table-title</th>
                                    <td>
                                      <input type="text" {...register('table_title', { required: true })} className="form-control" placeholder="table-title" />
                                    </td>
                                  </tr>
                                  <tr>
                                    <th scope="row" className="align-middle text-end">table-capacity</th>
                                    <td>
                                      <input type="number" {...register('table_capacity', { required: true })} className="form-control" placeholder="table-capacity" />
                                    </td>
                                  </tr>

                                </tbody>

                              </table>

                            </div>
                            <div className="modal-footer">
                              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                              <button type="submit" className="btn btn-primary" >Save changes</button>
                            </div>
                          </form>
                        </div>
                      </div>

                    </div>
                  </section>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>



    </>
  )
}

export default Edit_table