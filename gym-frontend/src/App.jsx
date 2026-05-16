import { useState } from "react";
import axios from "axios";
import Clients from "./components/Clients";

function App() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {

    try {

      const response = await axios.post(
        "http://localhost:3000/api/auth/login",
        {
          email,
          password
        }
      );

      console.log(response.data);

      localStorage.setItem(
        "token",
        response.data.token
      );

      alert("Login correcto 🔥");

    } catch (error) {

      console.log(error);

      alert("Error login");

    }

  };

  return (
    <div style={{ padding: "40px" }}>

      <h1>Gym System 💪</h1>

      <input
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={login}>
        Login
      </button>
      <Clients />
    </div>
  );
}

export default App;