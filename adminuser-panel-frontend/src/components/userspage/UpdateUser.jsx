import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import UserService from "../service/UserService";

function UpdateUser() {
  const navigate = useNavigate();
  const { userId } = useParams();

  const [userData, setUserData] = useState({
    name: "",
    email: "",
    role: "",
    city: "",
  });

  useEffect(() => {
    fetchUserDataById(userId);
  }, [userId]);

  const fetchUserDataById = async (userId) => {
    try {
      const token = localStorage.getItem("token");
      const role = localStorage.getItem("role");

      let response;

      if (role === "ADMIN") {
        // Admin diğer kullanıcıların verilerini çekebilir
        response = await UserService.getUserById(userId, token);
      } else {
        // User sadece kendi profilini çekebilir
        response = await UserService.getYourProfile(token);
      }

      const user = response.ourUsers;

      const normalizedUser = {
        name: user.name || user.username || "",
        email: user.email || "",
        role: user.role || "USER",
        city: user.city || "",
      };

      setUserData(normalizedUser);
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData((prevUserData) => ({ ...prevUserData, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔹 Role seçimi kontrolü
    if (!userData.role) {
      alert("Please select a role!");
      return; // form gönderilmesin
    }

    try {
      const confirmUpdate = window.confirm(
        "Are you sure you want to update this user?"
      );

      if (confirmUpdate) {
        const token = localStorage.getItem("token");
        const response = await UserService.updateUser(userId, userData, token);

        if (response.statusCode === 200) {
          alert("User updated successfully");
          navigate("/admin/user-management");
        } else if (response.statusCode === 400) {
          alert(response.message); // Örn: "This email is already used by another user"
        } else if (response.statusCode === 404) {
          alert(response.message); // Örn: "User not found for update"
        } else {
          alert("An unexpected error occurred");
        }
      }
    } catch (error) {
      console.error("Error updating user profile:", error);
      alert("An error occurred while updating user");
    }
  };

  // --- CSS Objeleri ---
  const isMobile = window.innerWidth <= 500;

  const styles = {
    container: {
      width: "90%",
      maxWidth: isMobile ? "280px" : "500px",
      margin: isMobile ? "2rem auto" : "50px auto",
      padding: isMobile ? "1.5rem" : "2.5rem",
      background:
        "linear-gradient(145deg, rgba(255,0,128,0.1), rgba(0,238,255,0.1))",
      backdropFilter: "blur(14px)",
      borderRadius: "20px",
      boxShadow: "0 10px 40px rgba(0,0,0,0.25)",
      border: "1px solid rgba(255,255,255,0.25)",
      transition: "transform 0.3s ease, boxShadow 0.3s ease",
      textAlign: "center",
      color: "#007bff",
      fontFamily: "'Poppins','Segoe UI',Tahoma,Geneva,Verdana,sans-serif",
      overflow: "hidden",
    },
    h2: {
      fontSize: isMobile ? "1.5rem" : "2rem",
      marginBottom: "1.5rem",
      color: "#007bff",
      textShadow: "0 0 8px rgba(0,123,255,0.5)",
    },
    formGroup: {
      marginBottom: "1.2rem",
      textAlign: "left",
    },
    label: {
      display: "block",
      marginBottom: "0.4rem",
      fontWeight: "500",
      color: "#007bff",
    },
    input: {
      width: "100%",
      padding: isMobile ? "0.7rem" : "0.8rem",
      borderRadius: "10px",
      border: "1px solid rgba(0,123,255,0.3)",
      background: "rgba(255,255,255,0.1)",
      color: "#007bff",
      fontSize: isMobile ? "0.85rem" : "1rem",
      transition: "all 0.3s ease",
    },
    button: {
      marginTop: "1.5rem",
      padding: isMobile ? "0.7rem 1.2rem" : "0.8rem 1.5rem",
      fontSize: isMobile ? "0.85rem" : "1rem",
      fontWeight: "600",
      border: "none",
      borderRadius: "10px",
      background: "linear-gradient(90deg,#007bff,#00e5ff)",
      color: "#fff",
      cursor: "pointer",
      transition: "all 0.3s ease",
      boxShadow: "0 4px 15px rgba(0,123,255,0.3)",
    },
  };

  return (
    <div
      style={styles.container}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow = "0 15px 50px rgba(0,123,255,0.4)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 10px 40px rgba(0,0,0,0.25)";
      }}
    >
      <h2 style={styles.h2}>Update User</h2>
      <form onSubmit={handleSubmit}>
        <div style={styles.formGroup}>
          <label style={styles.label}>Name:</label>
          <input
            style={styles.input}
            type="text"
            name="name"
            value={userData.name}
            onChange={handleInputChange}
            required
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Email:</label>
          <input
            style={styles.input}
            type="email"
            name="email"
            value={userData.email}
            onChange={handleInputChange}
            required
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Role:</label>
          <select
            style={styles.input}
            name="role"
            value={userData.role}
            onChange={handleInputChange}
            required
            disabled={localStorage.getItem("role") !== "ADMIN"}
          >
            <option value="">Select Role</option>
            <option value="ADMIN">ADMIN</option>
            <option value="USER">USER</option>
          </select>
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>City:</label>
          <input
            style={styles.input}
            type="text"
            name="city"
            value={userData.city}
            onChange={handleInputChange}
            required
          />
        </div>

        <button
          type="submit"
          style={styles.button}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background =
              "linear-gradient(90deg,#00e5ff,#007bff)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background =
              "linear-gradient(90deg,#007bff,#00e5ff)")
          }
        >
          Update
        </button>
      </form>
    </div>
  );
}

export default UpdateUser;
