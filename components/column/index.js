'use client';
import { useTheme } from '../../app/context/ThemeСontext/theme';
import React, { useState } from 'react';
import styles from '../../styles/column.module.css';
import Link from 'next/link';
import Image from 'next/image';
import logo from '../../public/logo.svg';
import home from '../../public/home.svg';
import home2 from '../../public/home2.svg';
import book from '../../public/read.svg';
import book2 from '../../public/book2.svg';
import mail from '../../public/mail.svg';
import mail2 from '../../public/mail2.svg';
import certificate from '../../public/certificate.svg';
import certificate2 from '../../public/certificate2.svg';
import setting from '../../public/setting.svg';
import setting2 from '../../public/setting2.svg';
import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';

const aside = [
  // { icon: home, icon2: home2, title: "home", href: "/dashboard" },
  { icon: book, icon2: book2, title: 'courses', href: '/courses' },
  { icon: book, icon2: book2, title: 'mycourses', href: '/mycourses' },
  // { icon: mail, icon2: mail2, title: 'results', href: '/results' },
  // {
  //   icon: certificate,
  //   icon2: certificate2,
  //   title: 'certificate',
  //   href: '/certificate',
  // },
  { icon: setting, icon2: setting2, title: 'account', href: '/account' },
  { icon: setting, icon2: setting2, title: 'settings', href: '/settings' },
];

const Column = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { currentTheme, imgColor } = useTheme(false);
  const { t } = useTranslation();

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null; // or a loading state
  }

  return (
    <>
      <div className={styles.header}>
        <button onClick={toggleVisibility} className={styles.toggleButton}>
          {currentTheme ? (
            <Image
              src={isVisible ? '/close2.svg' : '/menu2.svg'}
              alt={isVisible ? 'Close' : 'Menu'}
              width={24}
              height={24}
            />
          ) : (
            <Image
              src={isVisible ? '/close.svg' : '/menu.svg'}
              alt={isVisible ? 'Close' : 'Menu'}
              width={24}
              height={24}
            />
          )}
        </button>
      </div>
      <div
        className={`${styles.container} ${
          isVisible ? styles.visible : styles.hidden
        }`}
      >
        <div className={styles.column}>
          <Link className={styles.name} href='/dashboard'>
            <div className={styles.logo}>
              <Image className={styles.icon} src={logo} alt='logo' />
              <h1>rin.uz</h1>
            </div>
          </Link>
          <div className={styles.navbar}>
            {aside.map((item) => (
              <div key={item.title}>
                <p>
                  <Image
                    className={styles.navIcon}
                    src={imgColor ? item.icon2 : item.icon}
                    alt={item.title}
                  />
                  <Link className={styles.page} href={item.href}>
                    {t(`column.${item.title}`)}
                  </Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Column;
