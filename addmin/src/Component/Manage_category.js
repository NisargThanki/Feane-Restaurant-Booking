  import axios from 'axios'
  import React, {useEffect, useState} from 'react'
  import { useForm } from 'react-hook-form'
  import { Link } from 'react-router-dom'
import Left_bar from './Left_bar'

  function Manage_category() {

    const { register, handleSubmit, reset } = useForm()
    const [catdata, setcat] = useState([]);
    const getValue = async (frm) => {
      const res = await axios.post("http://localhost/project-1/Ad_category.php", JSON.stringify(frm));
      alert(res.data["msg"]);
      reset()
      
    }
    const fetchData = async () => {
      const res= await axios.get("http://localhost/project-1/allcat.php");
      setcat(res.data);
     
    };

    useEffect(()=>{
      fetchData()
    },[])

  const showval=(i)=>{
    const res=catdata.filter(v => v == i)

    console.log(res)
  }
    return (
      <>



   <main className="main-content position-relative max-height-vh-100 h-100 border-radius-lg ">
  
   <div className="container-fluid py-4">
  <div className="row">
    <div className="col-12">
      <div className="card my-4">
        <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
          <div className="bg-gradient-primary shadow-primary border-radius-lg pt-4 pb-3">
            <h6 className="text-white text-capitalize ps-3">Category-Managment</h6>
          </div>
        </div>
        <div className="card-body px-0 pb-2">
          <section className='container'>
            <section className='row justify-content-center'>
              <section className='col-md-8'>
                <div className="card shadow-sm border-0">
                  <div className="card-header bg-secondary  text-center">
                    <h2 className="mb-0 fw-lighter">Add Category</h2>
                  </div>
                  <div className="card-body">
                    <form method='post' onSubmit={handleSubmit(getValue)}>
                      <div className="mb-3">
                        <label htmlFor="categoryName" className="form-label">Category Name</label>
                        <input 
                          type="text" 
                          {...register('category', { required: true })} 
                          className="form-control" 
                          placeholder="Enter category name"
                        />
                      </div>
                      <div className="text-center">
                        <button 
                          type="submit" 
                          className="btn btn-success me-2"
                        >
                          Add Category
                        </button>
                        <button 
                          type="button" 
                          className="btn btn-secondary ms-2"
                          onClick={fetchData}
                        >
                          Show Categories
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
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

  export default Manage_category