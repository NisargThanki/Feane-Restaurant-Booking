import React, { useEffect } from 'react'
import Head_ from './Head_'
import Offer from './Offer'
import Our_menu from './Our_menu'
import About from './About'
import Clients from './Clients'
import Footer from './Footer'
import Book_ from './Book_'

function Dash_bord() {
  
  
  return (
    <>
   
  
  <Head_></Head_>
  <Offer></Offer>
    <div className="container-fluid py-4">
      <div className="row">
        <div className="col-md-12 ">
    <Our_menu></Our_menu>     
         
     </div>
    
      </div>
      <Book_></Book_>
        <About></About>
        <Clients></Clients>
    </div>
  

    
    </>
  )
}

export default Dash_bord