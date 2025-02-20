import styles from '../styles/Dashboard.module.css';
import Image from 'next/image';
import hello from '../public/hello.png';
import compass from '../public/compass.svg';
import Column from '@/components/column';

export default function Dashboard() {
  return (
    <div className={styles.container}>
      <div className={styles.column}>
      <Column/>
      </div>
      <div className={styles.dashboard}>
        <div className={styles.meet}>
          <div className={styles.text}>
          <h1>Hello, John</h1>
          <p>Welcome to your personal account - learn, track your progress <br/> and reach new heights in English with Grin.uz!</p>
          </div>
          <Image className={styles.hello} src={hello} />
        </div>
        <div className={styles.progress}>
          <div className={styles.levels}>
            <div className={styles.button}><div className={styles.icon}></div>Beginner</div>
            <div className={styles.button}><div className={styles.icon}></div>Intermediate</div>
            <div className={styles.button}><div className={styles.icon}></div>Advanced</div>
          </div>
      </div>
      <div className={styles.cards}>
        <div className={styles.card}></div>
        <div className={styles.card}></div>
        <div className={styles.card}></div>
        <div className={styles.card}></div>
        <div className={styles.card}></div>
        <div className={styles.card}></div>
      </div>
      </div>
    </div>
  );
}