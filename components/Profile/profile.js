"use client";
import { useEffect, useState } from 'react';
import { useProfile } from "../../app/context/ProfileContext";
import Image from "next/image";
import styles from "../../styles/Header.module.css";

export default function Header() {
  const { profileImage } = useProfile();
  const [name, setName] = useState('');
  
   // Загрузка значений и подписка на изменения
   useEffect(() => {
    // Функция для обновления состояния
    const updateValues = () => {
      const storedName = localStorage.getItem('name') || '';
  
      setName(storedName);
    };

    // Первоначальная загрузка
    updateValues();

    // Обработчик для изменений из других вкладок
    const handleStorageChange = (e) => {
      if (e.key === 'name') {
        updateValues();
      }
    };

    window.addEventListener('storage', handleStorageChange);

    // Отписка при размонтировании
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  return (
    <div className={styles.profile}>
      <Image src={profileImage} alt="Profile" width={40} height={40} className={styles.avatar} />
      <span className={styles.userName}>{name}</span>
    </div>
  );
}
