"use client";
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from "next/navigation"; 
import Profile from '../components/Profile/profile';
import { ProfileProvider } from './context/ProfileContext';
import MainContent from '@/components/maincontent';
import Column from '@/components/column';
import styles from '../styles/layout.module.css';
import logo from '../public/logo.svg';

export default function RootLayout({ children }) {

  const pathname = usePathname(); 
  
  return (
    <html lang="en">
      <head>
        <title>Grin</title>
      </head>
      <body>
          <div className={styles.body} style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
          <ProfileProvider>
        {pathname !== '/login' && (
            <div className={styles.header}>
              <div className={styles.box}></div>
              <Link className={styles.name} href='/dashboard'>
                        <div className={styles.logo}>
                            <Image className={styles.icon} src={logo} alt="logo" />
                            <h1 style={{ margin: 0}}>rin.uz</h1>
                        </div>
                    </Link>
              <Profile name="Kelvin Kleina" imageUrl="../../public/Guy.jpg" />
            </div>
          )}
      <div className={styles.content}>
      {pathname !== '/login' && (
        <Column/>
      )}
        <MainContent>{children}</MainContent>
        </div>
        </ProfileProvider>
        </div>
        </body>
    </html>
  );
}
