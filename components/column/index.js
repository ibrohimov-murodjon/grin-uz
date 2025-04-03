'use client'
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

const Column = () => {
    const [isVisible, setIsVisible] = useState(false);
    const {currentTheme, imgColor} = useTheme(false)

    const toggleVisibility = () => {
        setIsVisible(!isVisible);
    };

    return (
        <>
            <div className={styles.header}>
            <button onClick={toggleVisibility} className={styles.toggleButton}>
                {currentTheme ? <Image
                    src={isVisible ? '/close2.svg' : '/menu2.svg'}
                    alt={isVisible ? "Close" : 'Menu'}
                    width={24}
                    height={24}
                /> :
                <Image
                    src={isVisible ? '/close.svg' : '/menu.svg'}
                    alt={isVisible ? "Close" : 'Menu'}
                    width={24}
                    height={24}
                />}
                
            </button>
            </div>
            <div className={`${styles.container} ${isVisible ? styles.visible : styles.hidden}`}>
                <div className={styles.column}>
                    <Link className={styles.name} href='/dashboard'>
                        <div className={styles.logo}>
                            <Image className={styles.icon} src={logo} alt="logo" />
                            <h1>rin.uz</h1>
                        </div>
                    </Link>
                    <div className={styles.navbar}>
                        <p><Image className={styles.navIcon} src={imgColor ? home2 : home} alt="home" /><Link className={styles.page} href='/dashboard'>Home</Link></p>
                        <p><Image className={styles.navIcon} src={imgColor ? book2 : book} alt="read" /><Link className={styles.page} href='/courses'>My courses</Link></p>
                        <p><Image className={styles.navIcon} src={imgColor ? mail2 : mail} alt="mail" /><Link className={styles.page} href='/results'>Results</Link></p>
                        <p><Image className={styles.navIcon} src={imgColor ? certificate2 : certificate} alt="file" /><Link className={styles.page} href='/certificate'>Certificate</Link></p>
                        <p><Image className={styles.navIcon} src={imgColor ? setting2 : setting} alt="setting" /><Link className={styles.page} href='/settings'>Settings</Link></p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Column;