"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "../../styles/Login.module.css";
import Image from "next/image";
import logo from "../../public/logo.png";
import { useAuth } from "../context/auth-context";

export default function Login() {
  const [phonenumber, setPhonenumber] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState("");
  const { login, isLoading, error, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/dashboard");
    }
  }, [isAuthenticated, router]);

  const handlePhoneChange = (e) => {
    const value = e.target.value;
    // Allow numbers, plus sign, and spaces
    if (/^[\d+\s]*$/.test(value) || value === "") {
      setPhonenumber(value);
      setFormError("");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setFormError("");

    // Basic validation
    if (!phonenumber) {
      setFormError("Phone number is required");
      return;
    }

    if (!password) {
      setFormError("Password is required");
      return;
    }

    try {
      // Format phone number to match API requirements
      let formattedPhone = phonenumber.trim();

      // If user enters without +998, add it
      if (!formattedPhone.startsWith("+")) {
        formattedPhone = `+998${formattedPhone}`;
      }

      formattedPhone = formattedPhone.replace(/\s/g, "");

      await login(formattedPhone, password);
    } catch (err) {
      console.error("Login failed:", err);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.login}>
        <div className={styles.welcome}>
          <Image
            className={styles.logo}
            src={logo || "/placeholder.svg"}
            alt="Logo"
            width={80}
            height={80}
          />
          <h1>Welcome back</h1>
          <p>Great to have you back, let's get back to our studies.</p>
        </div>
        <form id="loginForm" className={styles.form} onSubmit={handleLogin}>
          <div className={styles.inputText}>Phone number</div>
          <input
            type="tel"
            placeholder="901234567"
            value={phonenumber}
            onChange={handlePhoneChange}
            required
            disabled={isLoading}
            className={styles.input}
          />
          <div className={styles.passwordContainer}>
            <div className={styles.inputText}>Password</div>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={isLoading}
              className={styles.input}
            />
          </div>

          {(formError || error) && (
            <p className={styles.error}>{formError || error}</p>
          )}

          <div className={styles.loginButton}>
            <button type="submit" disabled={isLoading}>
              {isLoading ? "Logging in..." : "Log in"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
