import React from 'react'
import Header from './Header'
import Footer from './Footer'
import Sidebar from './Sidebar'
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="d-flex">

     
      <Sidebar />

      <div className="flex-grow-1 d-flex flex-column min-vh-100">

        <Header />
  
       <div className="flex-grow-1">
          <Outlet />
        </div>

        <Footer />

      </div>

    </div>
  )
}

export default Layout;