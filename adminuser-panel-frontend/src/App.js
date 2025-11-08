// App.js
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import Navbar from "./components/common/Navbar";
import LoginPage from "./components/auth/LoginPage";
import RegistrationPage from "./components/auth/RegistrationPage";
import UserManagementPage from "./components/userspage/UserManagementPage";
import UserService from "./components/service/UserService";
import UpdateUser from "./components/userspage/UpdateUser";
import ProfilePage from "./components/userspage/ProfilePage";
import CreateAccount from "./components/auth/CreateAccount"; // <-- bu eklendi

function AppContent() {
  const location = useLocation();
  const hideNavbarOnPaths = ["/", "/login", "/create-account"];

  return (
    <div className="App">
      {!hideNavbarOnPaths.includes(location.pathname) && <Navbar />}
      <div className="content">
        <Routes>
          <Route exact path="/" element={<LoginPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/create-account" element={<CreateAccount />} />
          <Route path="/update-user/:userId" element={<UpdateUser />} />{" "}
          {/* herkes için */}
          {UserService.adminOnly() && (
            <>
              <Route path="/register" element={<RegistrationPage />} />
              <Route
                path="/admin/user-management"
                element={<UserManagementPage />}
              />
            </>
          )}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
