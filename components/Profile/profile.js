"use client";
import { useEffect, useState } from 'react';
import { useProfile } from "../../app/context/ProfileContext";
import Image from "next/image";
import styles from "../../styles/Header.module.css";

export default function Header() {
  const { profileImage } = useProfile();
  const [username, setUsername] = useState('');

  useEffect(() => {
    const savedUsername = localStorage.getItem('username');
    if (savedUsername) {
      setUsername(savedUsername);
    }
  }, []);

  return (
    <div className={styles.profile}>
      <Image src={profileImage} alt="Profile" width={40} height={40} className={styles.avatar} />
      <span className={styles.userName}>{username}</span>
    </div>
  );
}
