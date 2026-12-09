import React, { useEffect, useState } from 'react'
import Footer from './Footer'
import Our_menu from './Our_menu'
import Nav_bar from './Nav_bar'
import axios from 'axios'
import cart from './Cart.gif' 
import { ReactSession } from 'react-client-session';
import { NavLink } from 'react-router-dom'
import Card from './Card'
function User_menu() {

  const [item, setmenu] = useState([])

  const fetch = async () => {

    const res = await axios.get('http://localhost/project-1/Show_menu.php');
    setmenu(res.data)
    
  }
  let check= ReactSession.get('userid')
  useEffect(() => {
    fetch()
  }, [])


    
  
  return (
    <>
      <body class="sub_page">
        <Nav_bar></Nav_bar>
        <section className="food_section layout_padding-bottom">
                <div className="container">
                    <div className="heading_container heading_center">
                        <h2>
                            Our Menu
                        </h2>
                    </div>

                    <ul className="filters_menu">
                        <li className="active" data-filter="*">All</li>
                        <li data-filter=".burger">Burger</li>
                        <li data-filter=".pizza">Pizza</li>
                        <li data-filter=".pasta">Pasta</li>
                        <li data-filter=".fries">Fries</li>
                    </ul>

                    <div className="filters-content">
                        <div className="row grid">

                            {
                                item.map((item, k) => {
                                    return (
                                        <div className="col-sm-6 col-lg-4 all pizza">
                                            <div className="box">
                                                <Card item={item}></Card>
                                            </div>
                                        </div>

                                    )
                                })

                            }

                        </div>
                    </div>
                    
                </div>
            </section>
        

      </body>


    </>
  )
}

export default User_menu