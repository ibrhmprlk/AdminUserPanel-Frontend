import React, { useState } from "react";
import UserService from "../service/UserService";
import { useNavigate } from "react-router-dom";
import "../../RegistrationPage.css";
function RegistrationPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
    city: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔹 Role seçimi kontrolü
    if (!formData.role) {
      alert("Please select a role!");
      return; // form gönderilmesin
    }

    try {
      const token = localStorage.getItem("token");
      const response = await UserService.register(formData, token);

      if (response.statusCode === 200) {
        // ✅ Sadece başarılıysa formu sıfırla
        setFormData({
          name: "",
          email: "",
          password: "",
          role: "",
          city: "",
        });
        alert("User registered successfully");
        navigate("/admin/user-management"); // Başarılı kayıt sonrası yönlendirme
      } else if (response.statusCode === 400) {
        // ❌ Aynı e-posta veya backend uyarısı → form sıfırlanmasın
        alert(response.message);
      } else {
        alert("An unexpected error occurred");
      }
    } catch (error) {
      console.error("Error registering user:", error);
      alert("An error occurred while registering user");
    }
  };

  return (
    <div className="auth-container">
      <h2>Registration</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Role:</label>
          <select
            name="role"
            value={formData.role}
            onChange={handleInputChange}
          >
            <option value="">Select Role</option>
            <option value="ADMIN">ADMIN</option>
            <option value="USER">USER</option>
          </select>
        </div>

        <div className="form-group">
          <label>City:</label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleInputChange}
            placeholder="Enter city" // Görselde placeholder tam görünmüyor, tahminle tamamlandı.
          />
        </div>

        <button type="submit">Register</button>
      </form>
    </div>
  );
}
export default RegistrationPage;
