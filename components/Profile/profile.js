"use client";

import { useProfile } from "../../app/context/ProfileContext";
import { usePathname } from "next/navigation"; 
import Image from "next/image";
import styles from "../../styles/Header.module.css";

export default function Header() {
  const { profileImage } = useProfile();
  const pathname = usePathname(); 


  if (pathname === '/login' ) return null;

  return (
    <div className={styles.profile}>
      <Image src={profileImage} alt="Profile" width={40} height={40} className={styles.avatar} />
      <span className={styles.userName}>Kelvin Klein</span>
    </div>
  );
}
