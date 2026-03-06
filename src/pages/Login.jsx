import { useState } from "react";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../security/authContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // validar que username no este vacio
    if( username === "" || null){
        alert("Username is required");
        return;
    }

    // validar que password no este vacio
    if(password === "" || null){
        alert("Password is required");
        return;
    }

    alert(`username: ${username} \n password: ${password}`);

    if(login(username, password)){
      navigate("/dashboard");
    }else{
      alert("Invalid credentials")
    }

  };

  return (
    <div>
      <h1>Login</h1>
      <div>
        <input
          type="text"
          placeholder="Username"
          onChange={(event) => {
            setUsername(event.target.value);
          }}
        />
      </div>
      <div>
        <input
          type="password"
          placeholder="Password"
          onChange={(event) => {
            setPassword(event.target.value);
          }}
        />
      </div>

      <Button text="Login" action={handleLogin} type="primary" />
    </div>
  );
}

export default Login;
