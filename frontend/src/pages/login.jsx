import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const response = await fetch("https://eventora-backend-ux5s.onrender.com/login", {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          email,
          password
        })

      });

      const data = await response.json();

      alert(data.message);

      if (data.message === "Login Successful") {

        if (data.role === "admin") {

          navigate("/dashboard");

        } else if (data.role === "vendor") {

          navigate("/vendor-dashboard");

        } else {

          navigate("/");

        }

      }

    } catch (error) {

      alert("Server Error");

    }

  };

  return (
    <>

      <nav className="navbar">

        <div className="logo">
          Eventora
        </div>

        <ul className="nav-links">

          <li><Link to="/">Home</Link></li>

          <li><Link to="/vendors">Vendors</Link></li>

          <li><Link to="/aiplanner">AI Budget Planner</Link></li>

          <li><Link to="/contact">Contact</Link></li>

        </ul>

      </nav>

      <section className="login-section">

        <div className="login-box">

          <h1>Login</h1>

          <form onSubmit={handleLogin}>

            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit">
              Login
            </button>

          </form>

          <p style={{ marginTop: "20px" }}>
            Don't have an account?{" "}
            <Link to="/register">Register</Link>
          </p>

        </div>

      </section>

    </>
  );
}


export default Login;