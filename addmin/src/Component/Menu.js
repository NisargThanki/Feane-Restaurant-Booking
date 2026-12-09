import React, { useEffect, useState } from 'react'
import { set, useForm } from 'react-hook-form'
import axios from 'axios'
import './Menu.css'
function Menu() {

  const [catdata, setcat] = useState([])
  const { register, handleSubmit, reset } = useForm()

  const setval = async (frm) => {
    const formdata = new FormData();

    formdata.append('menu_name',frm.menu_name);
    formdata.append('menu_price',frm.menu_price);
    formdata.append('menu_dis',frm.menu_dis);
    formdata.append('menu_img',frm.menu_img[0]);
    formdata.append('cat_id',frm.cat_id);

    const res=await axios.post("http://localhost/project-1/Ad_menu.php",formdata)

    alert(res.data["msg"])
    
  }
  const fetchData = async () => {

    const result = await axios('http://localhost/project-1/show_cat.php');
    console.log(result.data); 
    setcat(result.data)
  }




  useEffect(() => {
    fetchData();
  }, []);





  return (

    <>
      <main >
        <div className="container-fluid py-4">
          <div className="row">
            <div className="col-12">
              <div className="card shadow-lg my-4">
                <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
                  <div className="bg-gradient-primary shadow-primary border-radius-lg pt-4 pb-3">
                    <h6 className="text-white text-capitalize ps-3">Menu-Management</h6>
                  </div>
                </div>
                <div className="card-body px-0 pb-2">
                  <form method='post' onSubmit={handleSubmit(setval)} className="form-container">
                    <table className="table table-bordered border border-2 table-hover table-custom">
                      <tbody>
                        <tr>
                          <td className="align-middle text-end">
                            <label className="col-form-label">Category</label>
                          </td>

                          <td >
                            <div className="form-group">
                              <label > select category</label>
                              <select
                                className="form-control"
                               {...register('cat_id',{required: true})}
                              >
                                {catdata.map((v, k) => (
                                  <option key={k} value={v.cat_id}>{v.cat_name}</option>
                                ))}
                              </select>
                            </div>
                          </td>

                        </tr>
                        <tr>
                          <td className="align-middle text-end">
                            <label className="col-form-label">Name</label>
                          </td>
                          <td>
                            <input type="text" {...register('menu_name', { required: true })} className="form-control" placeholder="Menu-name" />
                          </td>
                        </tr>
                        <tr>
                          <td className="align-middle text-end">
                            <label className="col-form-label">Price</label>
                          </td>
                          <td>
                            <input type="number" {...register('menu_price', { required: true })} className="form-control" placeholder="Menu-price" />
                          </td>
                        </tr>
                        <tr>
                        <td className="align-middle text-end">
                            <label className="col-form-label">Menu-description</label>
                          </td>
                          <td>
                            <textarea {...register('menu_dis', { required: true })} className='form-control'></textarea>
                          </td>
                        </tr>
                        <tr>
                          <td className="align-middle text-end">
                            <label className="col-form-label">Menu-photos</label>
                          </td>
                          <td>
                            <input type="file" {...register("menu_img")}  className="form-control-file" />
                          </td>
                        </tr>
                        <tr>
                          <td colSpan="2" className="text-center">
                            <button type="submit" className="btn btn-custom" >Submit</button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

    </>
  )
}

export default Menu 