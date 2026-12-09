import React from 'react'
import { Link } from 'react-router-dom'

function Left_bar() {
  return (
    <>
    
    <aside className="sidenav navbar navbar-vertical navbar-expand-xs border-0 border-radius-xl my-3 fixed-start ms-3   bg-gradient-dark" id="sidenav-main">
          <div className="sidenav-header">
            <i className="fas fa-times p-3 cursor-pointer text-white opacity-5 position-absolute end-0 top-0 d-none d-xl-none" aria-hidden="true" id="iconSidenav"></i>
            <a className="navbar-brand m-0" href="#">
              <img src="../assets/img/logo-ct.png" className="navbar-brand-img h-100" alt="main_logo" />
              <span className="ms-1 font-weight-bold text-white">Hello Admin</span>
            </a>
          </div><hr className="horizontal light mt-0 mb-2" />
          <div className="collapse navbar-collapse  w-auto " id="sidenav-collapse-main">
            <ul className="navbar-nav">
              <Link to={'/dashboard/category'}>
                <li className="nav-item">
                  <a className="nav-link text-white active bg-gradient-primary" >
                    <div className="text-white text-center me-2 d-flex align-items-center justify-content-center">
                      <i className="material-icons opacity-10">dashboard</i>
                    </div>
                    <span className="nav-link-text ms-1">Category-Managment</span>
                  </a>
                </li>
              </Link>
              <Link to={'/dashboard/edit_category'}>
                <li className="nav-item">
                  <a className="nav-link text-white " >
                    <div className="text-white text-center me-2 d-flex align-items-center justify-content-center">
                      <i className="material-icons opacity-10">dashboard</i>
                    </div>
                    <span className="nav-link-text ms-1">Edit-Category</span>
                  </a>
                </li>
              </Link>
              <Link to={'/dashboard/menu'}>
                <li className="nav-item">
                  <a className="nav-link text-white " >
                    <div className="text-white text-center me-2 d-flex align-items-center justify-content-center">
                      <i className="material-icons opacity-10">receipt_long</i>
                    </div>
                    <span className="nav-link-text ms-1">Menu</span>
                  </a>
                </li>
              </Link>
  
              <Link to={'/dashboard/Edit_menu'}>
                <li className="nav-item">
                  <a className="nav-link text-white " >
                    <div className="text-white text-center me-2 d-flex align-items-center justify-content-center">
                      <i className="material-icons opacity-10">receipt_long</i>
                    </div>
                    <span className="nav-link-text ms-1">Edit-Menu</span>
                  </a>
                </li>
              </Link>
              <Link to={'/dashboard/table'}>
                <li className="nav-item">
                  <a className="nav-link text-white ">
                    <div className="text-white text-center me-2 d-flex align-items-center justify-content-center">
                      <i className="material-icons opacity-10">table_view</i>
                    </div>
                    <span className="nav-link-text ms-1">Tables</span>

                  </a>
                </li>
              </Link>
              <Link to={'/dashboard/edit_table'}>
                <li className="nav-item">
                  <a className="nav-link text-white ">
                    <div className="text-white text-center me-2 d-flex align-items-center justify-content-center">
                      <i className="material-icons opacity-10">table_view</i>
                    </div>
                    <span className="nav-link-text ms-1">Edit-Tables</span>

                  </a>
                </li>
              </Link>
              <Link to={'/dashboard/user_manage'}>
                <li className="nav-item">
                  <a className="nav-link text-white " >
                    <div className="text-white text-center me-2 d-flex align-items-center justify-content-center">
                      <i className="material-icons opacity-10">view_in_ar</i>
                    </div>
                    <span className="nav-link-text ms-1">User-Managment</span>
                  </a>
                </li>
              </Link>

              <Link to={'/dashboard/order'}>
                <li className="nav-item">
                  <a className="nav-link text-white">
                    <div className="text-white text-center me-2 d-flex align-items-center justify-content-center">
                      <i className="material-icons opacity-10">view_in_ar</i>
                    </div>
                    <span className="nav-link-text ms-1">User-Order-Managment</span>
                  </a>
                </li>
              </Link>
              <Link to={'/dashboard/user_table'}>
                <li className="nav-item">
                  <a className="nav-link text-white">
                    <div className="text-white text-center me-2 d-flex align-items-center justify-content-center">
                      <i className="material-icons opacity-10">view_in_ar</i>
                    </div>
                    <span className="nav-link-text ms-1">User-Table-Managment</span>
                  </a>
                </li>
              </Link>


              <li className="nav-item mt-3">
                <h6 className="ps-4 ms-2 text-uppercase text-xs text-white font-weight-bolder opacity-8">Account pages</h6>
              </li>
              <Link to={'/dashboard/profile'}>
                <li className="nav-item">
                  <a className="nav-link text-white " >
                    <div className="text-white text-center me-2 d-flex align-items-center justify-content-center">
                      <i className="material-icons opacity-10">person</i>
                    </div>

                    <span className="nav-link-text ms-1">Profile</span>
                  </a>
                </li>
              </Link>

              <Link to={'/'}>
                <li className="nav-item">
                  <a className="nav-link text-white " >
                    <div className="text-white text-center me-2 d-flex align-items-center justify-content-center">
                      <i className="material-icons opacity-10">login</i>
                    </div>
                    <span className="nav-link-text ms-1">Sign In</span>
                  </a>
                </li>
              </Link>

              <Link to={'/sign_up'}>
                <li className="nav-item">
                  <a className="nav-link text-white ">
                    <div className="text-white text-center me-2 d-flex align-items-center justify-content-center">
                      <i className="material-icons opacity-10">assignment</i>
                    </div>
                    <span className="nav-link-text ms-1">Sign Up</span>
                  </a>
                </li>
              </Link>

            </ul>
          </div>

        </aside>
    
    
    </>
  )
}

export default Left_bar