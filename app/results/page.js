import styles from '../../styles/results.module.css';
import Column from '@/components/column';

export default function Results() {
    return(
        <div className={styles.results}>
                <Column/>
            <div className={styles.container}>
            <h1>Results page</h1>
            </div>
        </div>
    )
}