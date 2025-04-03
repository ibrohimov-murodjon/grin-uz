// app/ThemeToggle.js
'use client';
import { useTheme } from "../../app/context/ThemeСontext/theme";
import styles from '../../styles/column.module.css';
import Link from "next/link";
import Image from "next/image";

export default function ThemeToggle() {
  const { toggleTheme, moon, isDarkTheme } = useTheme()
  
  return (
    <p onClick={toggleTheme}><Image className={styles.navIcon} src={moon ? '/moon2.svg' : '/moon.svg'} alt='moon' width={22} height={22}></Image><Link className={styles.page} href="#">{isDarkTheme ? 'Light' : 'Dark'} theme</Link></p>
  );
}