import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {

    e.preventDefault();

    if (email === "" || password === "") {
      setError("Please fill all fields");
      return;
    }

    try {

      const res = await axios.post(
        "http://localhost:5001/login",
        {
          email,
          password
        }
      );

      if (res.data.success) {
        navigate("/dashboard");
      }

    } catch (err) {
      setError("Invalid Email or Password");
    }

  };

  return (

    <div className="container">

      <div className="overlay">

        <form className="login-box" onSubmit={handleLogin}>

          <h1>Sign In</h1>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          {error && <p className="error">{error}</p>}

          <button>Sign In</button>

        </form>

      </div>

    </div>

  );

}

export default Login;