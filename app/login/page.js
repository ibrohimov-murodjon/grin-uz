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
  const [phoneError, setPhoneError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const { login, isLoading, error, isAuthenticated } = useAuth();
  const router = useRouter();

  const getErrorMessage = (backendError) => {
    const errorMap = {
      phonenumber_or_password_invalid: "Hisob ma'lumotlari noto'g'ri",
      phone_number_required: "Telefon raqam kiritish shart",
      password_required: "Parol kiritish shart",
      network_error: "Tarmoq xatosi",
      server_error: "Server xatosi",
    };

    return errorMap[backendError] || backendError;
  };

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
      setPhoneError("");
    }
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    setPasswordError("");
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setPhoneError("");
    setPasswordError("");

    let hasError = false;

    // Basic validation
    if (!phonenumber) {
      setPhoneError("Phone number is required");
      hasError = true;
    }

    if (!password) {
      setPasswordError("Password is required");
      hasError = true;
    }

    if (hasError) {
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
          <p className={styles.notFound}>{getErrorMessage(error)}</p>
        </div>
        <form id="loginForm" className={styles.form} onSubmit={handleLogin}>
          <div className={styles.inputText}>Phone number</div>
          <div className={styles.formInput}>
            <input
              type="tel"
              placeholder="901234567"
              value={phonenumber}
              onChange={handlePhoneChange}
              disabled={isLoading}
              className={phoneError ? styles.errorBorderRed : styles.input}
              name="Telefon raqam"
            />
            {phoneError && <p className={styles.error}>{phoneError}</p>}
          </div>
          <div className={styles.inputText}>Password</div>
          <div className={styles.formInput}>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={handlePasswordChange}
              disabled={isLoading}
              className={passwordError ? styles.errorBorderRed : styles.input}
              name="Parol"
            />
            {passwordError && <p className={styles.error}>{passwordError}</p>}
          </div>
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
