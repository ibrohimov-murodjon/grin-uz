import styles from '../../styles/Dashboard.module.css';
import Image from 'next/image';
import hello from '../../public/hello.png';
import Column from '@/components/column';
import beginner from '../../public/beginner.svg';
import copy from '../../public/copy.svg';
import time from '../../public/time.svg';
import thumb from '../../public/thumb.svg';
import person from '../../public/person.svg';
import book from '../../public/book.svg';
import kid from '../../public/kid.svg';
import arrow from '../../public/arrow.svg';

export default function Dashboard() {
  return (
    <div className={styles.container}>
      <Column/>
      <div className={styles.dashboard}>
        <div className={styles.meet}>
          <div className={styles.text}>
          <h1>Hello, John</h1>
          <p>Welcome to your personal account - learn, track your progress <br/> and reach new heights in English with Grin.uz!</p>
          <div className={styles.dashBtn}>
            <p>See other courses</p>
          </div>
          </div>
          <Image alt='hello' className={styles.hello} src={hello} />
        </div>
        {/* <div className={styles.progress}>
          <div className={styles.levels}>
            <div className={styles.button}><div className={styles.icon}></div>Beginner</div>
            <div className={styles.button}><div className={styles.icon}></div>Intermediate</div>
            <div className={styles.button}><div className={styles.icon}></div>Advanced</div>
          </div>
      </div> */}
      <div className={styles.courses}>
        <p>English courses and programmes</p>
        <div className={styles.allBtn}>
          <Image alt='arrow' src={arrow}></Image>
          <p>Show All</p>
        </div>
      </div>
      <div className={styles.cards}>
        <div className={styles.card}>
          <Image alt='beginner' className={styles.cardImg} src={beginner}></Image>
          <div className={styles.buttons}>
            <div className={styles.lessons}>
              <Image alt='copy' src={copy}></Image>
              <p>18 Lesson</p>
            </div>
            <div className={styles.time}>
              <Image alt='time' src={time}></Image>
              <p>1h 30m</p>
            </div>
            <div className={styles.level}>
              <Image alt='thumb' src={thumb}></Image>
              <p>Beginner</p>
            </div>
          </div>
          <div className={styles.title}>
            <p>The English Master Course: <br/> English Grammar</p>
          </div>
          <div className={styles.person}>
            <Image alt='person' src={person}></Image>
            <p>Mr Samira</p>
          </div>
          <div className={styles.cardBtn}>
            <p>Join Now</p>
          </div>
        </div>
        <div className={styles.card}>
          <Image alt='beginner' className={styles.cardImg} src={book}></Image>
          <div className={styles.buttons}>
            <div className={styles.lessons}>
              <Image alt='copy' src={copy}></Image>
              <p>18 Lesson</p>
            </div>
            <div className={styles.time}>
              <Image alt='time' src={time}></Image>
              <p>1h 30m</p>
            </div>
            <div className={styles.level}>
              <Image alt='thumb' src={thumb}></Image>
              <p>Beginner</p>
            </div>
          </div>
          <div className={styles.title}>
            <p>The English Master Course: <br/> English Grammar</p>
          </div>
          <div className={styles.person}>
            <Image alt='person' src={person}></Image>
            <p>Mr Samira</p>
          </div>
          <div className={styles.cardBtn}>
            <p>Join Now</p>
          </div>
        </div>
        <div className={styles.card}>
          <Image alt='beginner' className={styles.cardImg} src={kid}></Image>
          <div className={styles.buttons}>
            <div className={styles.lessons}>
              <Image alt='copy' src={copy}></Image>
              <p>18 Lesson</p>
            </div>
            <div className={styles.time}>
              <Image alt='time' src={time}></Image>
              <p>1h 30m</p>
            </div>
            <div className={styles.level}>
              <Image alt='thumb' src={thumb}></Image>
              <p>Beginner</p>
            </div>
          </div>
          <div className={styles.title}>
            <p>The English Master Course: <br/> English Grammar</p>
          </div>
          <div className={styles.person}>
            <Image alt='person' src={person}></Image>
            <p>Mr Samira</p>
          </div>
          <div className={styles.cardBtn}>
            <p>Join Now</p>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}