import axios from 'axios'
import React, {useEffect, useState} from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import Left_bar from './Left_bar';


function Edit_category() {
  const [edit,setEdit] = useState([]); 
  const [catdata, setcat] = useState([]); 
    const { register, handleSubmit, reset } = useForm({
      defaultValues: edit[0]

    })
    
        const fetchData = async () => {
            const res= await axios.get("http://localhost/project-1/allcat.php");
            setcat(res.data);
        
        };
    
      useEffect(()=>{
        fetchData()
      },[])

      const update_rec=async(frm)=>{
        
        const res=await axios.post("http://localhost/project-1/update_category.php",JSON.stringify(frm))

        alert(res.data["result"])

        fetchData()
      }

      const del_cat= async(cat_id)=>{

        const del={did:cat_id}
        const res = await axios.post("http://localhost/project-1/delete_category.php",JSON.stringify(del));
      alert(cat_id);
      alert(res.data["msg"]);
      }
      
  
    const showval=(i)=>{
      let res=catdata.filter(v => v.cat_id == i)
  
      setEdit(res[0])
      reset(res[0])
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
                          <th scope="col">Category ID</th>
                          <th scope="col">Category Name</th>
                          <th scope="col">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                          {
                            catdata.map((v, k) => (
                              <tr key={k+1}>
                                <td>{v.cat_id}</td>
                                <td>{v.cat_name}</td>
                                <td>
                                  <button className="btn btn-sm btn-danger me-2" onClick={() => del_cat(v.cat_id)}>Delete</button>
                                  <button className="btn btn-sm btn-primary" onClick={() => showval(v.cat_id)} data-bs-toggle="modal" data-bs-target="#box">Edit</button>
                                </td>
                              </tr>
                            ))
                          }
                      </tbody>
                    </table>
                  </div>
                </section>
              </section>

              <section className="modal fade" id="box" data-bs-backdrop="static">
                <section className="modal-dialog">
                  <section className="modal-content">
                    <section className="modal-header bg-dark text-white">
                      Update Category
                      <button className="btn-close" data-bs-dismiss="modal"></button>
                    </section>

                    <section className="modal-body">
                      <form method="post" onSubmit={handleSubmit(update_rec)}>
                        <div className="mb-3">
                          <input type="text" {...register('cat_name', { required: true })} className="form-control" placeholder="Enter category name" />
                        </div>
                        <div className="text-center">
                          <button type="submit" className="btn btn-primary" data-bs-dismiss="modal">Update</button>
                        </div>
                      </form>
                    </section>
                  </section>
                </section>
              </section>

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

export default Edit_category