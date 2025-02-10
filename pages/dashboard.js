import styles from '../styles/Dashboard.module.css';
import Image from 'next/image';
import hello from '../public/hello.png';
import icon from '../public/logo.png';
import compass from '../public/compass.png';
import home from '../public/home.png';
import read from '../public/read.png';
import mail from '../public/mail.png';
import file from '../public/file.png';
import setting from '../public/setting.png';

export default function Dashboard() {
  return (
    <div className={styles.container}>
      <div className={styles.column}>
        <div className={styles.logo}>
          <Image className={styles.icon} src={icon}/>
          <h1>rin.uz</h1>
        </div>
        <div className={styles.navbar}>
        <p><Image src={home}/>Home</p>
        <p><Image src={read}/>My Courses</p>
        <p><Image src={mail}/>Results</p>
        <p><Image src={file}/>Certificate</p>
        <p><Image src={setting}/>Settings</p>
      </div>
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
            <div className={styles.button}><Image src={compass}/>Beginner</div>
            <div className={styles.button}><Image src={compass}/>Intermediate</div>
            <div className={styles.button}><Image src={compass}/>Advanced</div>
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