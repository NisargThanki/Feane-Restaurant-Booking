import axios from 'axios';
import React, { useEffect } from 'react';
import { Form, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

function Sign_in() { 
   const {register,handleSubmit,reset}= useForm()
   const navigate = useNavigate();
   
   const getval=async(frm)=>{

     const formdata = new FormData();
      formdata.append('user',frm.user)
      formdata.append('pass',frm.pass)
      const res=await axios.post(`http://localhost/project-1/Admin.php`,formdata);
      alert(res.data["msg"])
      
      if(res.data["msg"] == "Successful")
        {
          alert("Wellcome Admin ")
          navigate('/dashboard/category');

        }
        else
        {
          alert("Wrong Password")
        }
     // console.log(res.data)
    reset()

  }
  
  return (
    <>

    <main className="main-content  mt-0">
    <div className="page-header align-items-start min-vh-100" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497294815431-9365093b7331?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1950&q=80')" }}>
      <span className="mask bg-gradient-dark opacity-6"></span>
      <div className="container my-auto">
        <div className="row">
          <div className="col-lg-4 col-md-8 col-12 mx-auto">
            <div className="card z-index-0 fadeIn3 fadeInBottom">
              <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
                <div className="bg-gradient-primary shadow-primary border-radius-lg py-3 pe-1">
                  <h4 className="text-white font-weight-bolder text-center mt-2 mb-0">Sign in</h4>
                  <div className="row mt-3">
                    <div className="col-2 text-center ms-auto">
                      <a className="btn btn-link px-3" href="javascript:;">
                        <i className="fa fa-facebook text-white text-lg"></i>
                      </a>
                    </div>
                    <div className="col-2 text-center px-1">
                      <a className="btn btn-link px-3" href="javascript:;">
                        <i className="fa fa-github text-white text-lg"></i>
                      </a>
                    </div>
                    <div className="col-2 text-center me-auto">
                      <a className="btn btn-link px-3" href="javascript:;">
                        <i className="fa fa-google text-white text-lg"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="card-body">
                <form role="form" className="text-start" method='post' onSubmit={handleSubmit(getval)} >
                  <div className="input-group input-group-outline my-3">
                    <label className="form-label"></label>
                    <input {...register('user',{required:true})} type="email" className="form-control" placeholder='Email'/>
                  </div>

                  <div className="input-group input-group-outline mb-3">
                    <label className="form-label"></label>
                    <input  {...register('pass',{required: true})} type="password" className="form-control" placeholder='Password'/>
                  </div>


                  
                  <div className="form-check form-switch d-flex align-items-center mb-3">
                    <input className="form-check-input" type="checkbox" id="rememberMe"/>
                    <label className="form-check-label mb-0 ms-3" for="rememberMe">Remember me</label>
                  </div>
                  <div className="text-center">
                    <button type="submit"  className="btn bg-gradient-primary w-100 my-4 mb-2">Sign in</button>
                  </div>
                  
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <footer className="footer position-absolute bottom-2 py-2 w-100">
        <div className="container">
          <div className="row align-items-center justify-content-lg-between">
            <div className="col-12 col-md-6 my-auto">
              <div className="copyright text-center text-sm text-white text-lg-start">
                © <script>  
                  document.write(new Date().getFullYear())
                </script>,
                made with <i className="fa fa-heart" aria-hidden="true"></i> by
                <a href="https://www.creative-tim.com" className="font-weight-bold text-white" target="_blank">Creative Tim</a>
                for a better web.
              </div>
            </div>
            <div className="col-12 col-md-6">
              <ul className="nav nav-footer justify-content-center justify-content-lg-end">
                <li className="nav-item">
                  <a href="https://www.creative-tim.com" className="nav-link text-white" target="_blank">Creative Tim</a>
                </li>
                <li className="nav-item">
                  <a href="https://www.creative-tim.com/presentation" className="nav-link text-white" target="_blank">About Us</a>
                </li>
                <li className="nav-item">
                  <a href="https://www.creative-tim.com/blog" className="nav-link text-white" target="_blank">Blog</a>
                </li>
                <li className="nav-item">
                  <a href="https://www.creative-tim.com/license" className="nav-link pe-0 text-white" target="_blank">License</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  </main>



    </>
  )
}

export default Sign_in