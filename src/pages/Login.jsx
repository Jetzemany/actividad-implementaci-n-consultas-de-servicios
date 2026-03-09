import { useState } from "react";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../security/authContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth(); 

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  
  const handleLogin = async () => {
   
    if (!username.trim()) {
        alert("Username is required");
        return;
    }
    if (!password.trim()) {
        alert("Password is required");
        return;
    }

   
    const isLogged = await login(username, password);

    if (isLogged) {
      navigate("/dashboard");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div>
      <h1>Login</h1>
      <div>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>
      <div>
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      {}
      <Button text="Login" action={handleLogin} type="primary" />
    </div>
  );
}

export default Login;