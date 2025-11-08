import React, { useState, useEffect } from "react";
import UserService from "../service/UserService";
import { Link } from "react-router-dom";
import "../../Profile.css";
function ProfilePage() {
  const [profileInfo, setProfileInfo] = useState({});

  useEffect(() => {
    fetchProfileInfo();
  }, []); // Boş bağımlılık dizisi, bileşen yüklendiğinde bir kez çalışmasını sağlar.

  const fetchProfileInfo = async () => {
    try {
      const token = localStorage.getItem("token"); // Retrieve the token from localStorage
      const response = await UserService.getYourProfile(token);
      setProfileInfo(response.ourUsers);
    } catch (error) {
      console.error("Error fetching profile information:", error);
      // Kullanıcıya hata mesajı gösterme veya başka bir aksiyon alma
    }
  };
  return (
    <>
      <div className="profile-page-container">
        <h2>Profile Information</h2>
        <p>Name: {profileInfo.name}</p>
        <p>Email: {profileInfo.email}</p>
        <p>City: {profileInfo.city}</p>

        {/* Düzeltme: profile yerine profileInfo kullanıldı */}
        {profileInfo.id ? (
          <Link to={`/update-user/${profileInfo.id}`}>
            <button>Update This Profile</button>
          </Link>
        ) : null}
      </div>{" "}
    </>
  );
}

export default ProfilePage;
