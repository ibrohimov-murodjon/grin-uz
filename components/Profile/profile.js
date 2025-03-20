"use client";
import { useProfile } from "../../app/context/ProfileContext";
import Image from "next/image";
import styles from "../../styles/Header.module.css";

export default function Header() {
  const { profileImage } = useProfile();
  const name = localStorage.getItem('name');  

  return (
    <div className={styles.profile}>
      <Image src={profileImage} alt="Profile" width={40} height={40} className={styles.avatar} />
      <span className={styles.userName}>{name}</span>
    </div>
  );
}
