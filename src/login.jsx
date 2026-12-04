
import { useState } from "react";
import "./login.css"
export default function Login({setIsloggedIn}) {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [nameError, setNameError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [usernameError, setUsernameError] = useState("");
  const [loginWin, setLoginWin] = useState("");
  const [loginFail, setLoginFail] = useState("");
  const[email, setEmail]=useState("")
  const[emailError,setEmailError] = useState("")
 

  const loginUser = () => {
    if (validation() === true) {
      login();
    }
  };

  const validation = () => {
    setNameError(""); 
    setEmailError("")
    setUsernameError("");
    setPasswordError("");
    if (name === "") {
      setNameError("A name is required");
      return false;
    }

     if (email === "") {
      setEmailError("A email is required");
      return false;
    }

    if (username === "") {
      setUsernameError("A Surname is required");
      return false;
    }
    if (password === "") {
      setPasswordError("A Password is required");
      return false;
    }
    return true;
  };

  function login() {
    setLoginFail("");
    setLoginWin("");
    if (username === "phila" && password === "1992") {
      setLoginWin(`Welcome ${name}, loging in...`);
    } else {
      setLoginFail(`Sorry ${name}, wrong credentials`);
      return false;
    }
  }

  return (
    <>
      
      <div className="box">
       <h3>Enter your details to login</h3>
        <label>Name</label>
        <input
          type="text"
          placeholder="Enter your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
 <p style={{ color: "red", fontStyle: "italic" }}>{nameError} </p>

         <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
            
        />
        <p style={{ color: "red", fontStyle: "italic" }}>{emailError} </p>
        <label>Username/s</label>
        <input
          type="text"
          placeholder="Enter your Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <p style={{ color: "red", fontStyle: "italic" }}>{usernameError} </p>
        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        
        />
        <p style={{ color: "red", fontStyle: "italic" }}>{passwordError} </p>

        <button onClick={loginUser}>Login</button>
        <p style={{ color: "green" }}>{loginWin}</p>
        <p style={{ color: "red", fontStyle: "italic" }}>{loginFail} </p>
      </div>
    </>
  );
}
