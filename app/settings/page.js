"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useProfile } from "../context/ProfileContext";
import styles from "../../styles/settings.module.css";
import Image from "next/image";

export default function Settings() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { profileImage, setProfileImage } = useProfile();
  const fileInputRef = useRef(null);
  const router = useRouter();
  const [username, setUsername] = useState('');

  useEffect(() => {
    const savedUsername = localStorage.getItem('username');
    if (savedUsername) {
      setUsername(savedUsername);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    router.push('/settings');
  };

  
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setProfileImage(imageURL); 
    }
  };

 
  const handleDeletePhoto = () => {
    setProfileImage("/Guy.png");
  };

  return (
    <div className={styles.settings}>
      <div className={styles.container}>
        <h1>Profile Settings</h1>
        <div className={styles.settings}>
          <Image alt="profile" className={styles.guyImg} src={profileImage} width={100} height={100} />

          <input 
            type="file" 
            accept="image/*" 
            ref={fileInputRef} 
            className={styles.hiddenInput} 
            onChange={handleImageChange} 
            style={{ display: "none" }}
          />

          <button className={styles.button} onClick={() => fileInputRef.current.click()}>
            Change photo
          </button>
          <button className={styles.button2} onClick={handleDeletePhoto}>
            Delete photo
          </button>
        </div>

        <div className={styles.profile}>
          <form id="loginForm" className={styles.form} onSubmit={handleLogin}>
            <div className={styles.inputText}>Name</div>
            <input
              type="text"
              placeholder={username}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <div className={styles.inputText}>Username</div>
            <input
              type="email"
              placeholder="@kelvinklein"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <div className={styles.inputText}>Password</div>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </form>
        </div>
      </div>
    </div>
  );
}
