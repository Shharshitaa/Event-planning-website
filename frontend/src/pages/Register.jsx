import { Link } from "react-router-dom";
import { useState } from "react";

function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");

  const handleRegister = async (e) => {

    e.preventDefault();

    try {

      const response = await fetch("https://eventora-backend-ux5s.onrender.com/register", {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          name,
          email,
          password,
          role
        })

      });

      const data = await response.json();

      alert(data.message);

      if (data.message === "Registration Successful!") {

        setName("");
        setEmail("");
        setPassword("");

      }

    } catch (error) {

      alert("Server Error");

    }

  };

  return (
    <>
      {/* Navbar */}

      <nav className="navbar">

        <div className="logo">Eventora</div>

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/vendors">Vendors</Link></li>
          <li><Link to="/aiplanner">AI Budget Planner</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>

      </nav>

      {/* Register Section */}

      <section className="login-section">

        <div className="login-box">

          <h1>Create Account</h1>

          <form onSubmit={handleRegister}>

            <input
              type="text"
              id="name"
              placeholder="Enter Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              type="email"
              id="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              id="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            >
              <option value="customer">Customer</option>
              <option value="vendor">Vendor</option>
              <option value="admin">Admin</option>
            </select>

            <button type="submit">
              Register
            </button>

          </form>

          <p style={{ marginTop: "20px" }}>
            Already have an account?{" "}
            <Link to="/login">Login</Link>
          </p>

        </div>

      </section>

    </>
  );
}

export default Register;