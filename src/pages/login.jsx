import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function login() {
    try {
      const response = await axios.post(
        import.meta.env.VITE_API_URL + "/user/login",
        {
          email: email,
          password: password,
        }
      );
      console.log(response);
      toast.success("Login Successful");
      if (response.data.role == "admin") {
        navigate("/admin/");
      } else {
        navigate("/home");
      }
    } catch (error) {
      toast.error("Login Failed");
      console.log(error);
    }
  }

  return (
    <div className=" w-full h-full bg-[url('/logo.png')] bg-cover bg-center no-repeat">
      <div className="w-full h-full backdrop-blur-sm flex justify-center items-center">
        <div className="w-[450px] h-[600px] backdrop-blur-md shadow-2xl rounded-2xl border-2 border-primary flex flex-col items-center justify-center">
          <input
            type="email"
            placeholder="Email"
            className="w-[80%] h-12 m-5 p-3 rounded-b-lg border border-secondary outline-none"
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-[80%] h-12 m-5 p-3 rounded-b-lg border border-secondary outline-none"
            onChange={(e) => {
              setPassword(e.target.value);
            }}
          />

          <button
            onClick={login}
            className="w-[80%] h-12 m-5 p-3 block rounded-lg bg-accent text-white text-lg font-semibold hover:bg-accent/90 transition"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}
