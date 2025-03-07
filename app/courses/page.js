import styles from '../../styles/courses.module.css';
import Column from '@/components/column';
import Image from 'next/image';

export default function Courses() {
    return (
        <div className={styles.courses}>
            <div className={styles.column}>
                <Column />
            </div>
            <div className={styles.container}>
                <h1>Courses page</h1>
                <div className={styles.cardsContainer}>
                    <div className={styles.card}>
                        <div className={styles.box}><Image src="/english.svg" alt="English Course" width={116} height={106} /></div>
                        <div className={styles.info}>
                            <h2>The English Master Course:</h2>
                            <p>A Complete English Language Course: English Grammar, Speaking, Pronunciation, and Writing.</p>
                        </div>
                    </div>
                    <div className={styles.card}>
                        <div className={styles.box}><Image src="/book.svg" alt="English Course" width={116} height={106} /></div>
                    <div className={styles.info}>
                            <h2>The English Master Course:</h2>
                            <p>A Complete English Language Course: English Grammar, Speaking, Pronunciation, and Writing.</p>
                        </div>
                    </div>
                    <div className={styles.card}>
                        <div className={styles.box}><Image src="/child.svg" alt="English Course" width={116} height={106} /></div>
                    <div className={styles.info}>
                            <h2>The English Master Course:</h2>
                            <p>A Complete English Language Course: English Grammar, Speaking, Pronunciation, and Writing.</p>
                        </div>
                    </div>
                    <div className={styles.card}>
                        <div className={styles.box}><Image src="/women.svg" alt="English Course" width={116} height={106} /></div>
                    <div className={styles.info}>
                            <h2>The English Master Course:</h2>
                            <p>A Complete English Language Course: English Grammar, Speaking, Pronunciation, and Writing.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}



