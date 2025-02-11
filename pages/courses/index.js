import styles from '../../styles/courses.module.css';
import Column from '@/components/column';

export default function Courses() {
    return(
        <div className={styles.courses}>
            <div className={styles.column}>
                <Column/>
            </div>
            <div className={styles.container}>
            <h1>Courses page</h1>
            </div>
        </div>
    )
}