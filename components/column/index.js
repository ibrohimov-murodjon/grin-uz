import styles from '../../styles/column.module.css';
import Link from 'next/link';
import Image from 'next/image';
import icon from '../../public/logo.png';
import home from '../../public/home.png';
import read from '../../public/read.png';
import mail from '../../public/mail.png';
import file from '../../public/file.png';
import setting from '../../public/setting.png';

export default function Column() {
    return(
        <div className={styles.container}>
            <div className={styles.column}>
        <div className={styles.logo}>
        <Image className={styles.icon} src={icon}/>
          <h1>rin.uz</h1>
        </div>
        <div className={styles.navbar}>
        <p><Image src={home}/><Link className={styles.page} href='/dashboard'>Home</Link></p>
        <p><Image src={read}/><Link className={styles.page} href='/courses'>My courses</Link></p>
        <p><Image src={mail}/><Link className={styles.page} href='/results'>Results</Link></p>
        <p><Image src={file}/><Link className={styles.page} href='/certificate'>Certificate</Link></p>
        <p><Image src={setting}/><Link className={styles.page} href='/settings'>Settings</Link></p>
      </div>
      </div>
        </div>
    )
}