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
  const router = useRouter();
  

  const handleLogin = (e) => {
    e.preventDefault();
    // Здесь можно добавить логику аутентификации
    router.push('/dashboard');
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
  <input
      type="name"
      placeholder="Name"
      value={name}
      onChange={(e) => setName(e.target.value)}
      required
    />
    <input
      type="email"
      placeholder="Email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      required
    />
    <input
      type="password"
      placeholder="Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      required
    />
  <div className={styles.loginButton}>
  <button type="submit">Log in</button>
  </div>
    
  </form>
</div>
</div>
  );
}