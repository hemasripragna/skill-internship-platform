import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const navigate = useNavigate();

  const handleReset = () => {
    const savedUser = JSON.parse(localStorage.getItem("registeredUser")); // must match registration key

    if (!savedUser) {
      alert("No account found. Please register first.");
      return;
    }

    if (email === savedUser.email) {
      // Update password
      savedUser.password = newPassword;
      localStorage.setItem("registeredUser", JSON.stringify(savedUser));
      alert("Password reset successful. Please login with new password.");
      navigate("/login"); // redirect to login page
    } else {
      alert("Email not found. Please check your email.");
    }
  };

  return (
    <div>
      <h2>Forgot Password</h2>
      <input
        type="email"
        placeholder="Enter your registered email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Enter new password"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
      />
      <button onClick={handleReset}>Reset Password</button>
    </div>
  );
}

export default ForgotPassword;
