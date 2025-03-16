
import Column from '../../components/column';
import styles from '../../styles/results.module.css';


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