import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import Nav_bar from "./Nav_bar";
import Left_bar from "./Left_bar";
import Footer from './Footer';

function Dashbord() {
  return (
    <>
    <Left_bar></Left_bar>
  <main className="main-content position-relative max-height-vh-100 h-100 border-radius-lg ">
  <Nav_bar></Nav_bar>
    <div className="container-fluid py-4">
      <div className="row">
        <div className="col-md-12 ">
          <Outlet></Outlet>
        </div>
      </div>
      <Footer></Footer>  
    </div>
  </main>
    </>
  )
}

export default Dashbord