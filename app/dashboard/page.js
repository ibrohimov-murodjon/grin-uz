"use client";
import React from 'react';
import { useEffect, useState } from 'react';
import styles from '../../styles/Dashboard.module.css';
import Link from 'next/link';
import Image from 'next/image';
import beginner from '../../public/beginner.png';
import copy from '../../public/copy.svg';
import copy2 from '../../public/copy2.svg';
import time from '../../public/time.svg';
import time2 from '../../public/time2.svg';
import thumb from '../../public/thumb.svg';
import thumb2 from '../../public/thumb2.svg';
import person from '../../public/person.svg';
import book from '../../public/book.jpg';
import kid from '../../public/kid.jpg';
import arrow from '../../public/arrow.svg';
import { useTheme } from '../context/ThemeСontext/theme';
import { useTranslation } from 'react-i18next';

export default function Dashboard() {
  const [name, setName] = useState('');
  const {moon} = useTheme()
  const { t } = useTranslation();

  const renderTextWithLineBreaks = (text) => {
    return text.split('\n').map((aboutPage, index) => (
        <React.Fragment key={index}>
            {aboutPage}
            <br />
        </React.Fragment>
    ));
  };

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
    <div className={styles.container}>
      <div className={styles.dashboard}>
        <div className={styles.meet}>
          <div className={styles.text}>
          <h1>{t("dashboard.title")}, {name}!</h1>
          <p>{renderTextWithLineBreaks(t("dashboard.paragraph"))}</p>
          </div>
        </div>
      <div className={styles.courses}>
        <p>{t("dashboard.courses")}</p>
        <div className={styles.allBtn}>
          <Image alt='arrow' src={arrow}></Image>
          <p>{t("dashboard.showBtn")}</p>
        </div>
      </div>
      <div className={styles.cards}>
        <div className={styles.card}>
          <Image alt='beginner' className={styles.cardImg} src={beginner}></Image>
          <div className={styles.buttons}>
            <div className={styles.lessons}>
              <Image alt='copy' src={moon ? copy2 : copy}></Image>
              <p>18 {t("dashboard.lessons")}</p>
            </div>
            <div className={styles.title}>
              <p>The English Master Course: <br /> English Grammar</p>
            </div>
            <div className={styles.person}>
              <Image alt='person' src={person}></Image>
              <p>Mr Samira</p>
            </div>

            <Link href='/courses' className={styles.cardBtn}>Join now</Link>
          </div>
          <div className={styles.title}>
            <p>{t("dashboard.course")}</p>
          </div>
          <div className={styles.card}>
            <Image alt='beginner' className={styles.cardImg} src={kid}></Image>
            <div className={styles.buttons}>
              <div className={styles.lessons}>
                <Image alt='copy' src={moon ? copy2 : copy}></Image>
                <p>18 Lesson</p>
              </div>
              <div className={styles.time}>
                <Image alt='time' src={moon ? time2 : time}></Image>
                <p>1h 30m</p>
              </div>
              <div className={styles.level}>
                <Image alt='thumb' src={moon ? thumb2 : thumb}></Image>
                <p>Beginner</p>
              </div>
            </div>
            <div className={styles.title}>
              <p>The English Master Course: <br /> English Grammar</p>
            </div>
            <div className={styles.person}>
              <Image alt='person' src={person}></Image>
              <p>Mr Samira</p>
            </div>
            <Link href='/courses' className={styles.cardBtn}>  Join now  </Link>
          </div>
          <Link href='/courses' className={styles.cardBtn}>{t("dashboard.joinBtn")}</Link>
        </div>
        <div className={styles.card}>
          <Image alt='beginner' className={styles.cardImg} src={book}></Image>
          <div className={styles.buttons}>
            <div className={styles.lessons}>
              <Image alt='copy' src={moon ? copy2 : copy}></Image>
              <p>18 Lesson</p>
            </div>
            <div className={styles.time}>
              <Image alt='time' src={moon ? time2 : time}></Image>
              <p>1h 30m</p>
            </div>
            <div className={styles.level}>
              <Image alt='thumb' src={moon ? thumb2 : thumb}></Image>
              <p>Beginner</p>
            </div>
          </div>
          <div className={styles.title}>
            <p>{t("dashboard.course")}</p>
          </div>
          <div className={styles.person}>
            <Image alt='person' src={person}></Image>
            <p>Mr Samira</p>
          </div>
          <Link href='/courses' className={styles.cardBtn}>{t("dashboard.joinBtn")}</Link>
        </div>
        <div className={styles.card}>
          <Image alt='beginner' className={styles.cardImg} src={kid}></Image>
          <div className={styles.buttons}>
            <div className={styles.lessons}>
              <Image alt='copy' src={moon ? copy2 : copy}></Image>
              <p>18 Lesson</p>
            </div>
            <div className={styles.time}>
              <Image alt='time' src={moon ? time2 : time}></Image>
              <p>1h 30m</p>
            </div>
            <div className={styles.level}>
              <Image alt='thumb' src={moon ? thumb2 : thumb}></Image>
              <p>Beginner</p>
            </div>
          </div>
          <div className={styles.title}>
            <p>{t("dashboard.course")}</p>
          </div>
          <div className={styles.person}>
            <Image alt='person' src={person}></Image>
            <p>Mr Samira</p>
          </div>
          <Link href='/courses' className={styles.cardBtn}>{t("dashboard.joinBtn")}</Link>
        </div>
      </div>
      </div>
    </div>
  );
}