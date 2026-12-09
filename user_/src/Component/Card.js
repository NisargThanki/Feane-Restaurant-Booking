import axios from 'axios'
import React from 'react'
import toast from 'react-hot-toast';
import { ReactSession } from 'react-client-session';
import { NavLink } from 'react-router-dom';

const Card = ({ item },{key}) => {
    let fetch = ReactSession.get('userid')
    const show = (id) => {
      
        let existingArr = JSON.parse(sessionStorage.getItem('menu_id'));

      
        if (!Array.isArray(existingArr)) {
            existingArr = [];
        }
        if (existingArr.includes(id)) {
            alert('This item is already added');
        } else {
           
            existingArr.push(id);

            toast.success('Item added successfully')
            
            sessionStorage.setItem('menu_id', JSON.stringify(existingArr));
        }
    };
    return (
        <>
            {

                <div key={key}>
                    <div className="img-box">
                        <img src={`http://localhost/project-1/Upload/${item.menu_img}`} alt="" />
                    </div>
                    <div className="detail-box">
                        <h5>
                            {item.menu_name}
                        </h5>
                        <p >
                            {item.menu_dis.split(" ").slice(1, 25).join(" ")}...
                        </p>
                        <div className="options">
                            <div>
                                <h6>
                                    {item.menu_price}
                                </h6>
                            </div>
                            <div>
                                {
                                        fetch?(<button className='btn btn-warning rounded-5' onClick={()=>show(item.menu_id)}> +</button>):(<NavLink to={'/sign_in'}><button className='btn btn-warning rounded-5' onClick={()=>alert('first login')}> +</button></NavLink>
                                    )

                                }
                                
                            </div>


                        </div>
                    </div>
                </div >





            }

        </>
    )
}

export default Card
