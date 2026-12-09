import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import axios from 'axios'

import { debounce, rest } from 'lodash'
import { ReactSession } from 'react-client-session';
import Nav_bar from './Nav_bar'
import toast from 'react-hot-toast'

function Sign_in() {

    const { register, handleSubmit, reset } = useForm()
    const usenav = useNavigate();
    const [loading, setLoading] = useState(false);


    const getval = debounce(async (frm) => {
        setLoading(true); // Show the loader
    
        const formdata = new FormData();
        formdata.append('username', frm.username);
        formdata.append('password', frm.password);
    
        try {
          const res = await axios.post('http://localhost/project-1/Sign_in.php', formdata);
          (res.data["msg"] ==="Welcome user") ? toast.success(res.data["msg"]) : toast.error(res.data["msg"]);
    
          if (res.data['id'] !== null) {
            ReactSession.setStoreType("sessionStorage");
            ReactSession.set("userid", res.data['id']);
            ReactSession.set("user_name", res.data['user_name']);
            setTimeout(() => {
              usenav(-1); // Navigate back after 5 seconds
            }, 5000);
          }
        } catch (error) {
          toast.error("An error occurred. Please try again.");
        } finally {
          setLoading(false); // Hide the loader
        }
      }, 500);
    
    return (
        <>
 
          <Nav_bar></Nav_bar>
          <div className="container form-container  ">
                    <section className='row'>
                        <section className='col-md-12'>
                            <form onSubmit={handleSubmit(getval)}>
                                <table className='table table-responsive'>
                                    <h2>Sign In</h2>
                                    <div className="form-group">
                                        <label for="username" className='text-white'>Username</label>
                                        <input type="text" {...register('username', { required: true })} className="form-control" placeholder="Enter username" />
                                    </div>
                                    <div className="form-group">
                                        <label for="password" className='text-white'>Password</label>
                                        <input type="password" {...register('password', { required: true })} className="form-control" placeholder="Enter password" />
                                    </div>
                                    <button type="submit" className="btn btn-custom btn-block">Sign in</button>
                                    <div style={{display:'flex',justifyContent:'space-between', width:'100%'}}>
                                                <div  >
                                                    <p style={{backgroundColor:'rgba(51, 51, 51, 0.9)',color:'white'}}>Dont have account?</p>
                                                </div>
                                                <NavLink to={'/sign_up'}>
                                                <div style={{backgroundColor:'rgba(51, 51, 51, 0.9)'}}>
                                                
                                                    <p style={{textDecoration:'underline',color:'white'}}>Create New account</p>
                                                    
                                                </div>
                                                </NavLink>
                                    </div>
                                </table>
                            </form>
                        </section>

                    </section>
                </div>
           

           
           
            
        </>
    )
}

export default Sign_in