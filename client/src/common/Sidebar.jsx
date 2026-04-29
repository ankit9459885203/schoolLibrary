import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar bg-dark text-light p-3">
      <h5 className="text-white mb-4">Student Library 📚</h5>

      <ul className="nav flex-column">

        <li className="nav-item mb-2">
          <Link to="/" className="nav-link text-light">
            Dashboard
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link to="/users" className="nav-link text-light">
            Users
          </Link>
        </li>

         <li className="nav-item mb-2">
          <Link to="/subadmins" className="nav-link text-light">
           SubAdmins
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link to="/books" className="nav-link text-light">
            Books
          </Link>
        </li>


  <li className="nav-item mb-2">
          <Link to="/privacyPolicy" className="nav-link text-light">
             Privacy policy
          </Link>
        </li>

  <li className="nav-item mb-2">
          <Link to="/aboutUs" className="nav-link text-light">
            About Us
          </Link>
        </li>

  <li className="nav-item mb-2">
          <Link to="/terms" className="nav-link text-light">
             Terms 
          </Link>
        </li>

       

      </ul>
    </div>
  );
};

export default Sidebar;