import React from "react";
import { Link, } from "react-router-dom";
import { CgProfile } from "react-icons/cg";
import { MdArrowDropDown } from "react-icons/md";

const Header = () => {


  return (
    <nav className="navbar navbar-light bg-light shadow-sm px-3">



      {/* Right side */}
      <div className="ms-auto d-flex align-items-center gap-3">


        {/* Dropdown */}
        <div className="dropdown">
          <button
            className="btn border-0 bg-transparent"
            type="button"
            data-bs-toggle="dropdown"
          >
            <CgProfile size={30} />
            <MdArrowDropDown />
          </button>

          <ul className="dropdown-menu dropdown-menu-end">

            {/* Profile */}
            <li>
              <Link className="dropdown-item" to="/profile">
                Profile
              </Link>
            </li>

            {/* Change Password */}
            <li>
              <Link className="dropdown-item" to="/changePassword">
                Change Password
              </Link>
            </li>

            {/* Divider */}
            <li><hr className="dropdown-divider" /></li>

            {/* Logout */}
            <li>
              <Link className="dropdown-item text-danger" to="/logout">
                Logout
              </Link>
            </li>

          </ul>
        </div>

      </div>

    </nav>
  );
};

export default Header;

