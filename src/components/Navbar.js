import React from "react";
// import "./Sidebar.css";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav
      className="navbar shadow-sm"
      style={{
        backgroundColor: "#003466",
        //"#b6b7fd" ,
        paddingTop: "1.2rem",
        paddingBottom: "1.2rem",
      }}
    >
      <div className="d-flex align-items-center justify-content-between w-100 px-3">
        {/* Left: Hamburger */}
        <div className="d-flex align-items-center">
          <button className="btn btn-light">
            <i className="bi bi-list"></i>
          </button>
        </div>

        {/* Center: Title */}
        <div className="text-center flex-grow-1">
          <span className="navbar-brand mb-0 h1 text-white fw-bold">
            Admin Panel Template
          </span>
        </div>

        {/* Right: User Info */}
        <div className="d-flex align-items-center position-relative">
          <div className="user-dropdown dropdown">
            <span
              className="user-name text-white d-flex align-items-center"
              style={{ cursor: "pointer" }}
              id="userDropdown"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Ruhul Amin &nbsp;
              <span className="dropdown-arrow">v</span>
            </span>
            <ul
              className="dropdown-menu dropdown-menu-end"
              aria-labelledby="userDropdown"
            >
              <li>
                <a className="dropdown-item" href="/profile">
                  Profile
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="/logout">
                  Sign Out
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="/login">
                  Login
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>

    // <nav className="navbar shadow-sm" style={{ backgroundColor: "#003466" }}>
    //   <div className="container-fluid d-flex align-items-center justify-content-between">
    //     {/* Left: Hamburger */}
    //     <div style={{ width: "250px" }}>
    //       <button className="btn btn-light">
    //         <i className="bi bi-list"></i>
    //       </button>
    //     </div>

    //     {/* Center: Title */}
    //     <div className="text-center flex-grow-1">
    //       <span className="navbar-brand mb-0 h1 text-white fw-bold">
    //         Admin Panel Template
    //       </span>
    //     </div>

    //     {/* Right: User Info */}
    //     <div style={{ width: "250px" }} className="text-end position-relative">
    //       <div className="user-dropdown">
    //         <span className="user-name">
    //           {/* Logged-in username */}Ruhul Amin
    //         </span>
    //         <ul className="dropdown-menu">
    //           <li>
    //             <a href="/profile">Profile</a>
    //           </li>
    //           <li>
    //             <a href="/logout">Sign Out</a>
    //           </li>
    //           <li>
    //             <a href="/login">Login</a>
    //           </li>
    //         </ul>
    //       </div>
    //     </div>

    //     {/* -- */}
    //   </div>
    // </nav>
  );
};

export default Navbar;
