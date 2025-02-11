import styles from '../../styles/settings.module.css';
import Column from '@/components/column';

export default function Settings() {
    return(
        <div className={styles.settings}>
            <div className={styles.column}>
                <Column/>
            </div>
            <div className={styles.container}>
            <h1>Settings page</h1>
            </div>
        </div>
    )
}