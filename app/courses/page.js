import styles from '../../styles/courses.module.css';
import Column from '@/components/column';
import Profile from '@/components/Profile/profile';
import Image from 'next/image';

export default function Courses() {
    return (
        <div className={styles.courses}>
            <div className={styles.column}>
                <Column />
                <Profile/>
            </div>
            <div className={styles.container}>
                <h1>Courses page</h1>
                <div className={styles.cardsContainer}>
                    <div className={styles.card}>
                        <Image src="/english.png" alt="English Course" width={116} height={106} />
                        <div className={styles.info}>
                            <h2>Beginner</h2>
                            <p>A Complete English Language Course: English Grammar, Speaking, Pronunciation, and Writing.</p>
                        </div>
                    </div>
                    <div className={styles.card}>
                    <Image src="/book.png" alt="English Course" width={116} height={106} />
                    <div className={styles.info}>
                            <h2>Elementary</h2>
                            <p>A Complete English Language Course: English Grammar, Speaking, Pronunciation, and Writing.</p>
                        </div>
                    </div>
                    <div className={styles.card}>
                    <Image src="/child.png" alt="English Course" width={116} height={106} />
                    <div className={styles.info}>
                            <h2>Pre-intermediate</h2>
                            <p>A Complete English Language Course: English Grammar, Speaking, Pronunciation, and Writing.</p>
                        </div>
                    </div>
                    <div className={styles.card}>
                    <Image src="/women.png" alt="English Course" width={116} height={106} />
                    <div className={styles.info}>
                            <h2>Intermediate</h2>
                            <p>A Complete English Language Course: English Grammar, Speaking, Pronunciation, and Writing.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}



