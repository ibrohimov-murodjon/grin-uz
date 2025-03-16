"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from '../../styles/Login.module.css';
import Image from "next/image";
import logo from '../../public/logo.png';

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [errorMessage, setErrorMessage] = useState(""); // State for error message
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();

    // Password validation logic
    if (password === "1234") {
      // Password is correct, proceed with login
      router.push('/dashboard'); // Redirect to dashboard
    } else {
      // Password is incorrect, show error message
      setErrorMessage("Incorrect password. Please try again.");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.login}>
        <div className={styles.welcome}>
          <Image className={styles.logo} src={logo} alt="Logo" />
          <h1>Welcome back</h1>
          <p>Great to have you back, let's get back to our studies.</p>
        </div>
        <form id="loginForm" className={styles.form} onSubmit={handleLogin}>
        <div className={styles.inputText}>Name</div>
          <input
            type="text" // Changed from "name" to "text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <div className={styles.inputText}>Email</div>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <div className={styles.passwordContainer}>
          <div className={styles.inputText}>Password</div>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {errorMessage && <p className={styles.error}>{errorMessage}</p>} {/* Display error message */}
          </div>
          <div className={styles.loginButton}>
            <button type="submit">Log in</button>
          </div>
        </form>
      </div>
    </div>
  );
}