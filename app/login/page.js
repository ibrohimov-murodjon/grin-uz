"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from '../../styles/Login.module.css';
import Image from "next/image";
import logo from '../../public/logo.png';

export default function Login() {

  const [name, setName] = useState('');
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const router = useRouter();

  useEffect(() => {
    const savedName = localStorage.getItem('name') || '';
    const savedEmail = localStorage.getItem('email') || '';
    const savedPassword = localStorage.getItem('password') || '';

    setName(savedName);
    setEmail(savedEmail);
    setPassword(savedPassword);
  }, []);

  const handleNameChange = (e) => {
    const value = e.target.value;
    setName(value);
    localStorage.setItem('name', value);
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    localStorage.setItem('email', value);
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    localStorage.setItem('password', value);
  };
  
  
  const handleLogin = (e) => {
    e.preventDefault();
    if (password === "1234") {
      router.push('/dashboard');
    }
    else {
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
            type="text"
            placeholder="Name"
            value={name}
            onChange={handleNameChange}
            required
          />
          <div className={styles.inputText}>Email</div>
          <input
            type="email"
            value={email}
            onChange={handleEmailChange}
            required
          />
          <div className={styles.passwordContainer}>
          <div className={styles.inputText}>Password</div>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={handlePasswordChange}
              required
            />
            {errorMessage && <p className={styles.error}>{errorMessage}</p>}
          </div>
          <div className={styles.loginButton}>
            <button type="submit">Log in</button>
          </div>
        </form>
      </div>
    </div>
  );
}