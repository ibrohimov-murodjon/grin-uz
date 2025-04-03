"use client"
import { useState, useEffect, useRef } from 'react';
import { useProfile } from "../../app/context/ProfileContext";
import Image from "next/image";
import styles from "../../styles/profile.module.css";
import Link from 'next/link';
import settings from '../../public/settings.svg'
import settings2 from '../../public/settings2.svg'
import exit from '../../public/exit.svg'
import exit2 from '../../public/exit2.svg'
import { useTheme } from '@/app/context/ThemeСontext/theme';

export default function Profile() {
  const { profileImage } = useProfile();
  const [name, setName] = useState(null); // Инициализируем состояние для имени
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { currentTheme, imgColor } = useTheme(false);

  useEffect(() => {
    // Доступ к localStorage только на клиентской стороне
    if (typeof window !== 'undefined') {
      setName(localStorage.getItem('name'));
    }
  }, []);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const closeDropdown = () => {
    setIsOpen(false);
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        closeDropdown();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className={styles.dropdown} ref={dropdownRef}>
      <div onClick={toggleDropdown} className={styles.profile}>
        <Image src={profileImage} alt="Profile" width={40} height={40} className={styles.avatar} />
        <span className={styles.userName}>{name}</span>
      </div>
      {isOpen && (
        <div className={styles.dropdownContent}>
          <Link onClick={closeDropdown} className={styles.dropDownElement} href={'/settings'}><Image className={styles.dropdownImg} src={imgColor ? settings2 : settings} alt='settings'></Image>Profile</Link>
          <Link onClick={closeDropdown} className={styles.dropDownElement} href={'/login'}><Image className={styles.dropdownImg} src={imgColor ? exit2 : exit} alt='door'></Image>Log Out</Link>
        </div>
      )}
    </div>
  );
}