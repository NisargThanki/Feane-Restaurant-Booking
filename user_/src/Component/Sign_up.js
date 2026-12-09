import React, { useEffect, useState } from 'react'
import Footer from './Footer'
import { Link, NavLink } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import Nav_bar from './Nav_bar'
import toast from 'react-hot-toast'


function Sign_up() {

    const { register, handleSubmit, reset, watch } = useForm()
    const [citydata, setdata] = useState([]);
    const [state_data, set_state] = useState([]);

    const show_city = async () => {

        const result = await axios.get('http://localhost/project-1/Show_city.php')
        setdata(result.data)

    }
    const show_state = async () => {

        const res = await axios.get('http://localhost/project-1/Show_state.php')
        set_state(res.data);
    }



    useEffect(() => {

        show_city()
        show_state()
    }, [])

    const getval = async (frm) => {

        const formdata = new FormData();
        formdata.append('username', frm.username)
        formdata.append('password', frm.password)
        formdata.append('contact', frm.contact)
        formdata.append('state', frm.state)
        formdata.append('city', frm.city)

        const res = await axios.post('http://localhost/project-1/Sign_up.php', formdata)
        toast.success(res.data["msg"])

    }
    const selectedState = watch('state');

    // Filter cities based on the selected state
    const filteredCities = selectedState
        ? citydata.filter((city) => city.state_name === selectedState)
        : [];

    return (
        <>
        <Nav_bar></Nav_bar>
                <div className="container form-container-1">
                    <section className='row'>
                        <section className='col-md-12'>
                            <form onSubmit={handleSubmit(getval)}>
                                <table className='table table-responsive'>
                                    <h2>Sign Up</h2>
                                    <div className="form-group">
                                        <label for="username" className='text-white'>Username</label>
                                        <input type="text" {...register('username', { required: true })} className="form-control" placeholder="Enter username" />
                                    </div>
                                    <div className="form-group" >
                                        <label for="password" className='text-white'>Password</label>
                                        <input type="password" {...register('password', { required: true })} className="form-control" placeholder="Enter password" />
                                    </div>
                                    <div className="form-group">
                                        <label for="contact" className='text-white'>Contact</label>
                                        <input type="number"  {...register('contact', { required: true })} className="form-control" placeholder="Enter contact number" />
                                    </div>
                                    <div className="form-group">
                                        <label for="state" className='text-white'>State</label>
                                        <select className="form-control"  {...register('state', { required: true })}  >
                                            <option value="" disabled selected>Select state</option>
                                            {
                                                state_data.map((v, k) => {
                                                    return (
                                                        <option value={v.state_name} key={k} >{v.state_name}</option>
                                                    )


                                                })}

                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label for="city" className='text-white'>City</label>
                                        <select className="form-control"  {...register('city', { required: true })} >
                                            <option value="" disabled selected>Select city</option>

                                            {

                                                filteredCities.map((v, k) => {

                                                    return (

                                                        <option value={v.city_name} key={k}  >{v.city_name}</option>
                                                    )


                                                })}
                                        </select>
                                    </div>

                                    <button type="submit" className="btn btn-custom btn-block">Sign Up</button>
                                    <div style={{display:'flex',justifyContent:'space-between', width:'100%',backgroundColor:'rgba(51, 51, 51, 0.9)'}}>

                                                <div>
                                                    <p >Already have account?</p>
                                                </div>
                                                <NavLink to={'/sign_in'}>
                                                <div style={{backgroundColor:'rgba(51, 51, 51, 0.9)'}}>
                                                
                                                    <p style={{textDecoration:'underline',color:'white'}}>Sign-in</p>
                                                    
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

export default Sign_up