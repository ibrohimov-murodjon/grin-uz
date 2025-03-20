"use client";
import { useState, useEffect, useRef } from 'react';
import { useProfile } from "../../app/context/ProfileContext";
import Image from "next/image";
import styles from "../../styles/Header.module.css";
import Link from 'next/link';
import settings from '../../public/setting.svg';
import door from '../../public/door.svg';

export default function Profile() {
  const { profileImage } = useProfile();
  const name = localStorage.getItem('name');  
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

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
          <Link onClick={closeDropdown} className={styles.dropDownElement} href={'/settings'}><Image className={styles.dropdownImg} src={settings} alt='settings'></Image>Settings</Link>
          <Link onClick={closeDropdown} className={styles.dropDownElement} href={'/login'}><Image className={styles.dropdownImg} src={door} alt='door'></Image>Exit</Link>
        </div>
      )}
    </div>
  );
}