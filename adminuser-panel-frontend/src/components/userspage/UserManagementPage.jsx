import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import UserService from "../service/UserService";

function UserManagementPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await UserService.getAllUsers(token);
      setUsers(response.ourUsersList);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const deleteUser = async (userId) => {
    try {
      const confirmDelete = window.confirm(
        "Are you sure you want to delete this user?"
      );
      const token = localStorage.getItem("token");
      if (confirmDelete) {
        await UserService.deleteUser(userId, token);
        fetchUsers();
      }
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  const isMobile = window.innerWidth <= 500; // mobil kontrolü

  // --- CSS objeleri ---
  const styles = {
    container: {
      width: "95%",
      maxWidth: isMobile ? "350px" : "900px",
      margin: isMobile ? "1.5rem auto" : "50px auto", // mobilde üstten boşluk ve ortalama
      padding: isMobile ? "1rem" : "2rem",
      background: "rgba(0, 123, 255, 0.05)",
      borderRadius: "15px",
      boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
      fontFamily: "'Poppins','Segoe UI',Tahoma,Geneva,Verdana,sans-serif",
      color: "#007bff",
      textAlign: "center",

      // --- mobil ortalama için flex ---
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    },
    heading: {
      fontSize: isMobile ? "1.5rem" : "2rem",
      marginBottom: "1rem",
      color: "#007bff",
      textShadow: "0 0 8px rgba(0,123,255,0.5)",
    },
    regButton: {
      padding: isMobile ? "0.5rem 1rem" : "0.6rem 1.2rem",
      marginBottom: "1.5rem",
      borderRadius: "10px",
      border: "none",
      background: "linear-gradient(90deg,#007bff,#00e5ff)",
      color: "#fff",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.3s ease",
      marginRight: "0.5rem",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      marginTop: "1rem",
      fontSize: isMobile ? "0.85rem" : "1rem",
    },
    th: {
      padding: isMobile ? "0.5rem" : "0.8rem",
      borderBottom: "2px solid #007bff",
      textAlign: "left",
      fontWeight: "600",
    },
    td: {
      padding: isMobile ? "0.5rem" : "0.8rem",
      borderBottom: "1px solid rgba(0,123,255,0.2)",
    },
    actionButton: {
      padding: isMobile ? "0.3rem 0.6rem" : "0.4rem 0.8rem",
      borderRadius: "8px",
      border: "none",
      marginRight: "0.5rem",
      fontWeight: "500",
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
    deleteButton: {
      background: "linear-gradient(90deg,#ff4d4d,#ff1a1a)",
      color: "#fff",
    },
    updateButton: {
      background: "linear-gradient(90deg,#007bff,#00e5ff)",
      color: "#fff",
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Users Management Page</h2>

      <Link to="/register">
        <button
          style={styles.regButton}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background =
              "linear-gradient(90deg,#00e5ff,#007bff)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background =
              "linear-gradient(90deg,#007bff,#00e5ff)")
          }
        >
          Add User
        </button>
      </Link>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Email</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td style={styles.td}>{user.id}</td>
              <td style={styles.td}>{user.name}</td>
              <td style={styles.td}>{user.email}</td>
              <td style={styles.td}>
                <button
                  style={{ ...styles.actionButton, ...styles.deleteButton }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                  onClick={() => deleteUser(user.id)}
                >
                  Delete
                </button>
                <Link to={`/update-user/${user.id}`}>
                  <button
                    style={{ ...styles.actionButton, ...styles.updateButton }}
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
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserManagementPage;
