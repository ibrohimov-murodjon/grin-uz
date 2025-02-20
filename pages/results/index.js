import styles from '../../styles/results.module.css';
import Column from '@/components/column';


function Results() {
    return(
        <div className={styles.results}>
            <div className={styles.column}>
                <Column/>
            </div>
            <div className={styles.container}>
            <h1>Results page</h1>
            </div>
        </div>
    )
}

export default Results;