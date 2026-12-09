import axios from 'axios'
import React from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'


function Table() {
    const { register, handleSubmit, reset } = useForm()

    const getval = async(table) => {

        const formdata = new FormData();

    formdata.append('table_title',table.table_title);
    formdata.append('table_capacity',table.table_capacity);

        const res= await axios.post('http://localhost/project-1/Ad_table.php',formdata)
        
        alert(res.data["msg"]);
        console.log(table)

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
                                        <h6 className="text-white text-capitalize ps-3">Add table</h6>
                                    </div>
                                </div>
                                <div className="card-body px-0 pb-2">
                                    <form method='post' onSubmit={handleSubmit(getval)} className="form-container">
                                        <table className="table table-bordered border border-2 table-hover table-custom">
                                            <tbody>
                                                <tr>
                                                    <td className="align-middle" style={{ width: '20%' }}>
                                                        <label className="col-form-label">Table-title</label>
                                                    </td>
                                                    <td style={{ width: '80%' }}>
                                                        <input type="text" {...register('table_title', { required: true })} className="form-control" placeholder="Table-title" />
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className="align-middle" style={{ width: '20%' }}>
                                                        <label className="col-form-label">Number sitting capacity of table</label>
                                                    </td>
                                                    <td style={{ width: '80%' }}>
                                                        <input type="number" {...register('table_capacity', { required: true })} className="form-control" placeholder="Number-of-people" />
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td colSpan="2" className="text-center">
                                                        <button type="submit" className="btn btn-dark">Submit</button>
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

export default Table