import { useState } from "react";
import api from "../src/lib/api";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");

  const handleSignup = async () => {
    try {
      const res = await api.post("/signup", { email, password, password_confirmation: passwordConfirmation });
      localStorage.setItem("token", res.data.token);
      alert("Signup successful!");
      window.location.href = "/organizations";
    } catch (err) {
      console.error(err.response?.data || err);
      alert("Signup failed");
    }
  };

  return (
    <div>
      <h1>Signup</h1>
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <input placeholder="Confirm Password" type="password" value={passwordConfirmation} onChange={(e) => setPasswordConfirmation(e.target.value)} />
      <button onClick={handleSignup}>Sign Up</button>
    </div>
  );
}
