import Profile from '@/components/Profile/profile';
import styles from '../../styles/results.module.css';
import Column from '@/components/column';


export default function Results() {
    return(
        <div className={styles.results}>
            <div className={styles.column}>
                <Column/>
                <Profile/>
            </div>
            <div className={styles.container}>
            <h1>Results page</h1>
            </div>
        </div>
    )
}