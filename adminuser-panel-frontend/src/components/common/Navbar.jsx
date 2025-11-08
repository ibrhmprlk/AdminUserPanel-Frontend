import React from "react";
import { Link } from "react-router-dom";
import UserService from "../service/UserService";
import "../../Navbar.css";
function Navbar() {
  const isAuthenticated = UserService.isAuthenticated();
  const isAdmin = UserService.isAdmin();

  const handleLogout = (e) => {
    e.preventDefault(); // linkin default navigasyonunu engelle
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout) {
      UserService.logout();
      window.location.href = "/"; // başarılı logout sonrası yönlendirme
    }
  };

  return (
    <nav>
      <ul>
        {isAuthenticated && (
          <li>
            <Link to="/profile">Profile</Link>
          </li>
        )}
        {isAdmin && (
          <li>
            <Link to="/admin/user-management">User Management</Link>
          </li>
        )}
        {isAuthenticated && (
          <li>
            <Link to="/" onClick={handleLogout}>
              Logout
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
