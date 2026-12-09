
import Card from './Card'
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { NavLink } from 'react-router-dom';

function Our_menu() {

    const [Menu, setMenu] = useState([])
    const fetch = async () => {
        try {
            const res = await axios.get('http://localhost/project-1/DashboardMenu.php');
            console.log(res.data); // Check the structure of the data
            setMenu(res.data);
        } catch (error) {
            console.error("Error fetching menu data:", error);
        }
    };

    useEffect(() => {

        fetch()

    }, [])

    return (
        <>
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
                                Menu.map((item, k) => {
                                    return (
                                        <div className="col-sm-6 col-lg-4 all pizza">
                                            <div className="box">
                                                <Card item={item} key={k}></Card>
                                            </div>
                                        </div>

                                    )
                                })

                            }

                        </div>
                    </div>
                    <div className="btn-box">
                      
                        
                        <NavLink to={'/menu'}>
                            View More
                            
                        </NavLink>
                        
                    </div>
                </div>
            </section>


        </>
    )
}

export default Our_menu