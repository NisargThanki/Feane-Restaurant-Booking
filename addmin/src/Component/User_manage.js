import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'

function User_manage() {

  const [user_data, setdata] = useState([])
  const [state, setState] = useState([])
  const [city, setCity] = useState([])
  const [edit, setedit] = useState({});
  const [filteredCities, setFilteredCities] = useState([]);
  const { register, handleSubmit, reset, watch, setValue } = useForm({

    defaultValues: edit
  })
  const fetch_data = async () => {

    const res = await axios.get('http://localhost/project-1/Show_user.php')
    setdata(res.data);

  }

  const show_state = async () => {
    const res = await axios.get('http://localhost/project-1/Show_state.php')
    setState(res.data)


  }

  const show_city = async () => {
    const res = await axios.get('http://localhost/project-1/Show_city.php')
    setCity(res.data);

  }



  useEffect(() => {

    fetch_data()
    show_city()
    show_state()

  }, [])


  useEffect(() => {

    reset(edit)

  }, [edit, reset])

  const showdata = (user_id) => {
    const user = user_data.find(u => u.user_id === user_id);
    setedit(user);

  }

  const selectedState = watch('state');
  const selectedCity = watch('city');

  useEffect(() => {
    // Filter cities based on the selected state
    if (selectedState) {
      const filtered = city.filter((city) => city.state_name === selectedState);
      setFilteredCities(filtered);
      // Reset the city field when state changes
      if (filtered.length > 0) {
        setValue('city', filtered[0].city_name); // Set to the first city in the filtered list
      } else {
        setValue('city', ''); // Clear the city field if no cities match
      }
    } else {
      setFilteredCities([]);
      setValue('city', ''); // Clear the city field if no state is selected
    }
  }, [selectedState, city, setValue])
  const getval = async (data) => {

    const formdata = new FormData()
    formdata.append('user_id', data.user_id)
    formdata.append('user_name', data.user_name)
    formdata.append('user_contact', data.user_contact)
    formdata.append('state', data.state)
    formdata.append('city', data.city);
    console.log(formdata)

    const result = await axios.post('http://localhost/project-1/update_user.php', formdata)
    alert(result.data["msg"])
  }

  const del_user = async (user_id) => {
    alert(user_id)
    const del = { did: user_id }
    const res = await axios.post('http://localhost/project-1/delete_user.php', JSON.stringify(del))
    alert(res.data["msg"])
    fetch_data()
  }


  const activateUser = async (user_id, currentStatus) => {
   
    const up={user:user_id,status:currentStatus}
    const res = await axios.post('http://localhost/project-1/update_user_status.php',JSON.stringify(up));
    alert(res.data["msg"]);
    fetch_data()
  };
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

                      <th scope="col">User-name</th>
                      <th scope="col">user-password</th>
                      <th scope="col">user-contact</th>
                      <th scope="col">user-state</th>
                      <th scope="col">user-city</th>
                      <th scope="col">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {
                      user_data.map((v, k) => {

                        return (

                          <tr key={k}>
                            <td>{v.user_name}</td>
                            <td>{v.user_pass}</td>
                            <td>{v.user_contact}</td>
                            <td>{v.user_state}</td>
                            <td>{v.user_city}</td>
                            <td>
                              <button className="btn btn-sm btn-danger me-2" onClick={() => del_user(v.user_id)} >Delete</button>
                              <button className="btn btn-sm btn-primary" onClick={() => showdata(v.user_id)} data-bs-toggle="modal" data-bs-target="#box">Edit</button>
                              <button className={`btn btn-sm ${v.user_status === 'Active' ? 'btn-success' : 'btn-dark-blue'} ms-2`} onClick={() => activateUser(v.user_id, v.user_status)}>
                                {v.user_status === 'Active' ? 'Active' : 'Deactivate'}
                              </button>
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
        <div className="container-fluid py-4">

        </div>
      </main>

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
                      <th scope="row" className="align-middle text-end">User</th>
                      <td>
                        <input className='form-control' type='text'{...register('user_name', { required: true })}></input>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="align-middle text-end">contact</th>
                      <td>
                        <input className='form-control' type='number'{...register('user_contact', { required: true })}></input>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="align-middle text-end">state</th>
                      <td>
                        <select className='form-control'  {...register('state', { required: true })}>
                          {
                            state.map((v, k) => {
                              return (
                                <option key={k} value={v.state_name}>{v.state_name}</option>
                              )
                            })
                          }
                        </select>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="align-middle text-end">city</th>
                      <td>
                        <select className='form-control' {...register('city', { required: true })}>
                          {filteredCities.map((v, k) => (
                            <option key={k} value={v.city_name}>
                              {v.city_name}
                            </option>
                          ))}
                        </select>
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

    </>
  )
}

export default User_manage