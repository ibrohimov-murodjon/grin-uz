import styles from '../../styles/certificate.module.css';
import Column from '@/components/column';
import Image from 'next/image';
import cardImg from '../../public/image.png';
import pdfimg from '../../public/pdf.png'


export default function Certificate() {
    return(
        <div className={styles.certificate}>
            <div className={styles.column}>
                <Column/>
            </div>
            <div className={styles.container}>
            <h1>Certificate received</h1>
            <div className={styles.row}>
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                    <Image alt ='certificate' className={styles.cardImg} src={cardImg}/>
                    </div>
                    <div className={styles.cardBody}><h2>English Pronunciation Masterclass</h2></div>
                    <div className={styles.cardButton}>
                    <a className={styles.a}href="/anuha.pdf" download="anuha.pdf">
                     <button className={styles.button}><Image alt = 'pdf' className={styles.pdfimg} src={pdfimg}/> Download Certificate</button>
                    </a>
                    </div>
                </div>
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                    <Image alt ='certificate' className={styles.cardImg} src={cardImg}/>
                    </div>
                    <div className={styles.cardBody}><h2>Advanced English Fluency The Complete Guide</h2></div>
                    <div className={styles.cardButton}>
                    <a className={styles.a}href="/anuha.pdf" download="anuha.pdf">
                     <button className={styles.button}><Image alt = 'pdf' className={styles.pdfimg} src={pdfimg}/> Download Certificate</button>
                    </a>
                    </div>
                </div>
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                    <Image alt ='certificate' className={styles.cardImg} src={cardImg}/>
                    </div>
                    <div className={styles.cardBody}><h2>Master English Grammar Advanced Level</h2></div>
                    <div className={styles.cardButton}>
                    <a className={styles.a}href="/anuha.pdf" download="anuha.pdf">
                     <button className={styles.button}><Image alt = 'pdf' className={styles.pdfimg} src={pdfimg}/> Download Certificate</button>
                    </a>
                    </div>
                </div>
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                    <Image alt ='certificate' className={styles.cardImg} src={cardImg}/>
                    </div>
                    <div className={styles.cardBody}><h2>English Pronunciation Masterclass</h2></div>
                    <div className={styles.cardButton}>
                    <a className={styles.a}href="/anuha.pdf" download="anuha.pdf">
                     <button className={styles.button}><Image alt = 'pdf' className={styles.pdfimg} src={pdfimg}/> Download Certificate</button>
                    </a>
                    </div>
                </div>
            </div>
            </div>
        </div>
    )
}