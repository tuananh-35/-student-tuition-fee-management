import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../services/api";

export default function Login() {

  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {

    try {

      const res = await axios.post(
        `${API_BASE_URL}/api/auth/login`,
        {
          username,
          password,
        }
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "role",
        res.data.role
      );

      alert("Login Success");

      window.location.href = "/dashboard";

    } catch (err) {

      alert("Login Failed");
    }
  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-10 rounded-2xl shadow-xl w-[400px]">

        <h1 className="text-3xl font-bold mb-6 text-center">
          Đăng nhập
        </h1>

        <input
          type="text"
          placeholder="Tên đăng nhập"
          className="w-full border p-3 rounded-lg mb-4"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Mật khẩu"
          className="w-full border p-3 rounded-lg mb-4"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600"
        >
         Đăng nhập
        </button>
        <button

  onClick={() =>
    navigate("/viewer")
  }

  className="
  w-full
  bg-gray-500
  text-white
  p-4
  rounded-xl
  mt-3
  "

>

  Xem Dữ Liệu

</button>

      </div>

    </div>
  );
}