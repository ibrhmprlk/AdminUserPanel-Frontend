import axios from "axios";
class UserService {
  static BASE_URL = "http://localhost:1010";
  static async login(email, password) {
    try {
      const response = await axios.post(`${UserService.BASE_URL}/auth/login`, {
        email,
        password,
      });

      // 💡 KRİTİK DÜZELTME: Token ve rolü localStorage'a kaydet
      const { token, role } = response.data;

      if (token) {
        localStorage.setItem("token", token);
      }
      if (role) {
        localStorage.setItem("role", role);
      }

      return response.data;
    } catch (error) {
      throw error;
    }
  }
  static async register(userData, token) {
    // userDate yerine userData kullanılmalı
    try {
      const response = await axios.post(
        `${UserService.BASE_URL}/auth/register`,
        userData, // 1. Parametre: Gönderilecek Veri
        {
          headers: { Authorization: `Bearer ${token}` }, // 2. Parametre: Config
        }
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }
  static async create(userData) {
    try {
      const response = await axios.post(
        `${UserService.BASE_URL}/auth/create`,
        userData // gönderilecek veri
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async getAllUsers(token) {
    try {
      const response = await axios.get(
        `${UserService.BASE_URL}/admin/get-all-users`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }
  static async getYourProfile(token) {
    try {
      const response = await axios.get(
        `${UserService.BASE_URL}/adminuser/get-profile`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }
  static async getUserById(userId, token) {
    try {
      const response = await axios.get(
        `${UserService.BASE_URL}/admin/get-users/${userId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }
  static async deleteUser(userId, token) {
    try {
      const response = await axios.delete(
        `${UserService.BASE_URL}/admin/delete/${userId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }
  static async updateUser(userId, userData, token) {
    // token içinden rolü al
    const role = localStorage.getItem("role");
    const endpoint =
      role === "ADMIN"
        ? `/admin/update/${userId}`
        : `/user/updateuser/${userId}`; // USER kendi endpoint’inden update yapacak

    try {
      const response = await axios.put(
        `${UserService.BASE_URL}${endpoint}`,
        userData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  /* AUTHHENTICATION CHECKER */
  static logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
  }
  static isAuthenticated() {
    const token = localStorage.getItem("token");
    return !!token;
  }
  static isAdmin() {
    const role = localStorage.getItem("role");
    return role === "ADMIN";
  }
  static isUser() {
    const role = localStorage.getItem("role");
    return role === "USER";
  }
  static adminOnly() {
    return this.isAuthenticated() && this.isAdmin();
  }
}
export default UserService;
