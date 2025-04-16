'use client'
import styles from '../../styles/courses.module.css';
import Link from 'next/link';
import beginner from '../../public/courses/beginner.jpg';
import book from '../../public/courses/book.jpg';
import kid from '../../public/courses/kid.jpg';
import teacher from '../../public/courses/teacher.svg';
import { useTranslation } from 'react-i18next';

export default function Courses() {
    const { t } = useTranslation();
    
    return (
        <div className={styles.courses}>
            <div className={styles.container}>
                <h1>{t("courses.title")}</h1>
                <div className={styles.cardsContainer}>
                    <Link href='/Beginner' className={styles.card}>
                        <img 
                            className={styles.image} 
                            src={beginner.src} 
                            alt="English Course" 
                            width={116} 
                            height={106} 
                            loading="eager"
                        />
                        <div className={styles.info}>
                            <h2>{t("courses.beginner")}</h2>
                            <p>{t("courses.beginnerParagraph")}</p>
                        </div>
                    </Link>
                    <Link href='/Elementary' className={styles.card}>
                        <img 
                            className={styles.image} 
                            src={book.src} 
                            alt="English Course" 
                            width={116} 
                            height={106}
                            loading="eager" 
                        />
                        <div className={styles.info}>
                            <h2>Elementary</h2>
                            <p>{t("courses.elementaryParagraph")}</p>
                        </div>
                    </Link>
                    <Link href='/PreIntermediate' className={styles.card}>
                        <img 
                            className={styles.image} 
                            src={kid.src} 
                            alt="English Course" 
                            width={116} 
                            height={106} 
                            loading="eager"
                        />
                        <div className={styles.info}>
                            <h2>Pre-intermediate</h2>
                            <p>{t("courses.preInterParagraph")} </p>
                        </div>
                    </Link>
                    <Link href='/intermediate' className={styles.card}>
                        <img 
                            className={styles.image} 
                            src={teacher.src} 
                            alt="English Course" 
                            width={116} 
                            height={106} 
                            
                        />
                        <div className={styles.info}>
                            <h2>Intermediate</h2>
                            <p>{t("courses.interParagraph")}</p>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    );
}