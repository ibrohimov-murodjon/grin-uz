'use client'

import styles from '../../styles/certificate.module.css';
import Image from 'next/image';
import cardImg from '../../public/image.png';
import pdfimg from '../../public/pdf.png'
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';

export default function Certificate() {
    const { t } = useTranslation();
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
      setIsMounted(true);
    }, []);
  
    if (!isMounted) {
      return null; // or a loading state
    }

    return(
        <div className={styles.certificate}>
            <div className={styles.container}>
            <h1>{t("certificate.title")}</h1>
            <div className={styles.row}>
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                    <Image alt ='certificate' className={styles.cardImg} src={cardImg}/>
                    </div>
                    <div className={styles.cardBody}><h2>{t("certificate.pronounciation")}</h2></div>
                    <div className={styles.cardButton}>
                    <a className={styles.a}href="/anuha.pdf" download="anuha.pdf">
                     <button className={styles.button}><Image alt = 'pdf' className={styles.pdfimg} src={pdfimg}/>{t("certificate.downloadBtn")}</button>
                    </a>
                    </div>
                </div>
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                    <Image alt ='certificate' className={styles.cardImg} src={cardImg}/>
                    </div>
                    <div className={styles.cardBody}><h2>{t("certificate.fluency")}</h2></div>
                    <div className={styles.cardButton}>
                    <a className={styles.a} href="/anuha.pdf" download="anuha.pdf">
                     <button className={styles.button}><Image alt = 'pdf' className={styles.pdfimg} src={pdfimg}/>{t("certificate.downloadBtn")}</button>
                    </a>
                    </div>
                </div>
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                    <Image alt ='certificate' className={styles.cardImg} src={cardImg}/>
                    </div>
                    <div className={styles.cardBody}><h2>{t("certificate.pronounciation")}</h2></div>
                    <div className={styles.cardButton}>
                    <a className={styles.a}href="/anuha.pdf" download="anuha.pdf">
                     <button className={styles.button}><Image alt = 'pdf' className={styles.pdfimg} src={pdfimg}/>{t("certificate.downloadBtn")}</button>
                    </a>
                    </div>
                </div>
            </div>
            </div>
        </div>
    )
}