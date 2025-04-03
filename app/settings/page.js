"use client";
import { useTheme } from "../context/ThemeСontext/theme";
import { useState, useRef, useEffect } from "react";
import { useProfile } from "../context/ProfileContext";
import styles from "../../styles/settings.module.css";
import Image from "next/image";

export default function Settings() {

  const { currentTheme, changeTheme, themes } = useTheme()
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { profileImage, setProfileImage } = useProfile();
  const fileInputRef = useRef(null);

  useEffect(() => {
    const savedName = localStorage.getItem('name');
    const savedEmail = localStorage.getItem('email');
    const savedPassword = localStorage.getItem('password');

    if (savedName) setName(savedName);
    if (savedEmail) setEmail(savedEmail);
    if (savedPassword) setPassword(savedPassword);
  }, []);

  const handleSave = () => {
    localStorage.setItem('name', name);
    localStorage.setItem('email', email);
    localStorage.setItem('password', password);
    window.location.reload();
  };

useEffect(() => {
  const updateValues = () => {
    const storedImage = localStorage.getItem("profileImage");

    if (storedImage) {
      setProfileImage(storedImage);
    }
  };
  updateValues();
  const handleStorageChange = (e) => {
    if (e.key === 'name' || e.key === 'email' || e.key === 'password' || e.key === "profileImage") {
      updateValues();
    }
  };

  window.addEventListener('storage', handleStorageChange);

  // Отписка при размонтировании
  return () => {
    window.removeEventListener('storage', handleStorageChange);
  };
}, []);

const handleImageChange = (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onloadend = () => {
      const imageURL = reader.result;
      setProfileImage(imageURL);
      localStorage.setItem("profileImage", imageURL);
    };
    reader.readAsDataURL(file);
  }
};

const handleDeletePhoto = () => {
  setProfileImage("/Guy.png");
  localStorage.removeItem("profileImage");
};

  return (
    <div className={styles.settings}>
      <div className={styles.container}>
        <h1>My Settings</h1>
        <div className={styles.profile}>
          <div className={styles.form}>
            <div className={styles.text}>
              <h1>Profile</h1>
              <p>Your personal information and account <br/> security settings.</p>
            </div>
            <div className={styles.res}>
            <div className={styles.image}>
              <Image alt="profile" className={styles.guyImg} src={profileImage} width={100} height={100} />
              <input 
                type="file" 
                accept="image/*" 
                ref={fileInputRef} 
                className={styles.hiddenInput} 
                onChange={handleImageChange} 
                style={{ display: "none" }}
              />
              <div className={styles.buttons}>
                <button className={styles.button} onClick={() => fileInputRef.current.click()}>
                  Change photo
                </button>
                <button className={styles.button2} onClick={handleDeletePhoto}>
                  Delete photo
                </button>
              </div>
            </div>
            <div className={styles.inputs}>
            <div className={styles.inputText}>Name</div>
            <input
              type="text"
              maxLength={16}
              placeholder={name}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <div className={styles.inputText}>Email</div>
            <input
              type="email"
              placeholder={email}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <div className={styles.inputText}>Password</div>
            <input
              type="password"
              placeholder={password}
              defaultValue={1234}
              required
            />
            </div>
          </div>
          </div>
          <div className={styles.language}>
            <div className={styles.text}>
              <h1>Language</h1>
              <p>Customize your language</p>
            </div>
            <div className={styles.languageButtons}>
              <button>RU</button>
              <button>EN</button>
              <button>UZ</button>
            </div>
          </div>
          <div className={styles.theme}>
            <div className={styles.text}>
              <h1>Theme Color</h1>
              <p>Choose a preferred theme for the app</p>
            </div>
            <div className={styles.themeButtons}>
            {Object.keys(themes).map(themeName => (
          <button
            key={themeName}
            onClick={() => changeTheme(themeName)}
            className={`${styles.themeButton} ${currentTheme === themeName ? styles.active : ''}`}
            style={{
              width: "50px",
              height: "50px",
              borderRadius: "50%",
              border: "1px transparent",
              margin: "10px",
              backgroundColor: themes[themeName].btnColor,
              color: themes[themeName].text
            }}
          >
          </button>
          ))}
            </div>
          </div>
        </div>
            <button className={styles.save} onClick={handleSave}>Save changes</button>
      </div>
    </div>
  );
}