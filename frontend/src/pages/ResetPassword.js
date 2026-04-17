import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function ResetPassword() {

  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleReset = () => {

    const savedUser = JSON.parse(localStorage.getItem("user"));

    const updatedUser = {
      ...savedUser,
      password: password
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));

    alert("Password updated successfully");

    navigate("/login");
  };

  return (
    <div>

      <h2>Reset Password</h2>

      <input
        type="password"
        placeholder="Enter new password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleReset}>Reset Password</button>

    </div>
  );
}

export default ResetPassword;
