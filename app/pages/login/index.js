"use client";
import { useState } from 'react';
import styles from '../login/login.module.css';

export default function Login() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (username === 'green' && password === '1234') {
      setLoggedIn(true);
    } else {
      alert('Login yoki parol xato!');
    }
  };

  if (!loggedIn) {
    return (
      <div className={styles.loginContainer}>
        <h1>O‘quv Platformasi</h1>
        <div className={styles.loginBox}>
          <label>Login:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Login"
          />
          <label>Parol:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Parol"
          />
          <button onClick={handleLogin}>Kirish</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.menuContainer}>
      <h1>Xush kelibsiz, Green!</h1>
      <div className={styles.menuCard}>
        <h2>Koreys tili</h2>
        <button onClick={() => alert('Koreys tili kurslari video darslari!')}>Ko‘rish</button>
      </div>
      <div className={styles.menuCard}>
        <h2>Ingliz tili dasturlash</h2>
        <button onClick={() => alert('Ingliz tili dasturlash kurslari video darslari!')}>Ko‘rish</button>
      </div>
    </div>
  );
}