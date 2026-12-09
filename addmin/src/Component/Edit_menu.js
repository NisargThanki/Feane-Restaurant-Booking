import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'

function Edit_menu() {
  const [catdata, setcat] = useState([]);
  const [edit, setedit] = useState({});
  const [catmenu, setmenu] = useState([]);


  const { register, handleSubmit, reset } = useForm({
    defaultValues: edit
  });

  const editMenu = async () => {
    const result = await axios.get('http://localhost/project-1/Edit_menu.php');
    setcat(result.data);
  };

  const fetchData = async () => {
    const res = await axios.get('http://localhost/project-1/allcat.php');
    setmenu(res.data);

  };

  useEffect(() => {
    editMenu();
    fetchData();
  }, []);

  const showval = (i) => {
    const res = catdata.find(v => v.cat_id === i);
    setedit(res);
    reset(res);
  };

  const update_val = async (frm) => {
    const formdata = new FormData();
    formdata.append('menu_id', frm.menu_id);
    formdata.append('cat_id', frm.cat_id);
    formdata.append('cat_name', frm.cat_name);
    formdata.append('menu_name', frm.menu_name);
    formdata.append('menu_price', frm.menu_price);
    formdata.append('menu_dis', frm.menu_dis);
    formdata.append('menu_img', frm.menu_img[0]);


    const res = await axios.post('http://localhost/project-1/update_menu.php', formdata);


    window.location.reload();

  };
  const delval = async (menu_id) => {

    const del = { did: menu_id }
    const res = await axios.post('http://localhost/project-1/delete_menu.php', JSON.stringify(del));
    alert(res.data["msg"]);
  }





  return (
    <>
      <main className="main-content position-relative max-height-vh-100 h-100 border-radius-lg bg-gradient-light">
      
          <div className="row">
            <div className="col-md-12">
              <div className="card shadow-lg my-4">
                <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
                  <div className="bg-gradient-primary shadow-primary border-radius-lg pt-4 pb-3">
                    <h6 className="text-white text-capitalize ps-3">Edit-Management</h6>
                  </div>
                </div>
                <div className="card-body  px-0 pb-2">
                  <section className="container">
                    <section className="row">
                      <section className="col-md-12">
                        <div className="mt-1">

                          <table className="table table-hover table-striped table-bordered border border-1 table-responsive-lg">
                            <thead className="table-dark">
                              <tr>

                                <th scope="col">Category</th>
                                <th scope="col">Menu-name</th>
                                <th scope="col">Menu-price</th>
                                <th scope="col">Menu-description</th>
                                <th scope="col">Menu-photo</th>
                                <th scope="col">Action</th>
                              </tr>
                            </thead>
                            <tbody>
                              {
                                catdata.map((v, k) => {

                                  return (

                                    <tr key={k}>


                                      <td>{v.cat_name}</td>
                                      <td>{v.menu_name}</td>
                                      <td>{v.menu_price}</td>
                                      <td>
                                      <textarea className='form-control' style={{height:'100px', width:'500px'}}>{v.menu_dis}</textarea>
                                      </td>
                                      <td><img src={`http://localhost/project-1/Upload/${v.menu_img}`} className='w-100 card-img center'></img></td>
                                      <td>
                                        <button className="btn btn-sm btn-danger me-2" onClick={() => delval(v.menu_id)} >Delete</button>
                                        <button className="btn btn-sm btn-primary" onClick={() => showval(v.cat_id,)} data-bs-toggle="modal" data-bs-target="#box">Edit</button>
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
                          <form method='post' onSubmit={handleSubmit(update_val)} >
                            <div className="modal-body">

                              <table className="table table-bordered table-striped table-hover table-danger">

                                <tbody>
                                  <tr>
                                    <th scope="row" className="align-middle text-end"> select category</th>
                                    <td>
                                      <div className="form-group">
                                        <label > select category</label>
                                        <select
                                          className="form-control"
                                          {...register('cat_id', { required: true })}
                                        >
                                          {catmenu.map((v, k) => (
                                            <option key={k} value={v.cat_id}>{v.cat_name}</option>
                                          ))}
                                        </select>
                                      </div>
                                    </td>
                                  </tr>
                                  <tr>
                                    <th scope="row" className="align-middle text-end">Name</th>
                                    <td>
                                      <input type="text" {...register('menu_name', { required: true })} className="form-control" placeholder="Menu-name" />
                                    </td>
                                  </tr>
                                  <tr>
                                    <th scope="row" className="align-middle text-end">Price</th>
                                    <td>
                                      <input type="number" {...register('menu_price', { required: true })} className="form-control" placeholder="Menu-price" />
                                    </td>
                                  </tr>
                                  <tr>
                                    <th scope="row" className="align-middle text-end">Description</th>
                                    <td>

                                      <textarea  className='form-control' {...register('menu_dis', { required: true })} ></textarea>


                                    </td>
                                  </tr>
                                  <tr>
                                    <th scope="row" className="align-middle text-end">Menu Photos</th>
                                    <td>
                                      {edit.menu_img && <img src={`http://localhost/project-1/Upload/${edit.menu_img}`} className='w-50' />}
                                    </td>
                                  </tr>
                                  <tr>
                                    <td colSpan={2}>
                                      <input type="file" {...register("menu_img", { required: true })} className="form-control-file mt-2" />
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
      </main>



    </>
  )
}

export default Edit_menu