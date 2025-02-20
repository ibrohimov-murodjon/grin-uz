import styles from '../../styles/certificate.module.css';
import Column from '@/components/column';

function Certificate() {
    return(
        <div className={styles.certificate}>
            <div className={styles.column}>
                <Column/>
            </div>
            <div className={styles.container}>
            <h1>Certificate page</h1>
            </div>
        </div>
    )
}

export default Certificate;