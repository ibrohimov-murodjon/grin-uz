import styles from '../../styles/courses.module.css';
import Column from '@/components/column';

import Image from 'next/image';
import beginner from '../../public/courses/beginner.svg';
import book from '../../public/courses/book.svg';
import kid from '../../public/courses/kid.svg';
import teacher from '../../public/courses/teacher.svg';
import Link from 'next/link';


export default function Courses() {
    return (
        <div className={styles.courses}>
                <Column />
            <div className={styles.container}>
                <h1>Courses</h1>
                <div className={styles.cardsContainer}>
                    <Link href='/Beginner' className={styles.card}>
                        <Image className={styles.image} src={beginner} alt="English Course" width={116} height={106} />
                        <div className={styles.info}>
                            <h2>Beginner</h2>
                            <p>A Complete English Language Course: English Grammar, Speaking, Pronunciation, and Writing.</p>
                        </div>
                    </Link>
                    <Link href='/Elementary' className={styles.card}>
                    <Image className={styles.image} src={book} alt="English Course" width={116} height={106} />
                    <div className={styles.info}>
                            <h2>Elementary</h2>
                            <p>A Complete English Language Course: English Grammar, Speaking, Pronunciation, and Writing.</p>
                        </div>
                    </Link>
                    <Link href='/PreIntermediate' className={styles.card}>
                    <Image className={styles.image} src={kid} alt="English Course" width={116} height={106} />
                    <div className={styles.info}>
                            <h2>Pre-intermediate</h2>
                            <p>A Complete English Language Course: English Grammar, Speaking, Pronunciation, and Writing.</p>
                        </div>
                    </Link>
                    <Link href='/intermediate' className={styles.card}>
                    <Image className={styles.image} src={teacher} alt="English Course" width={116} height={106} />
                    <div className={styles.info}>
                            <h2>Intermediate</h2>
                            <p>A Complete English Language Course: English Grammar, Speaking, Pronunciation, and Writing.</p>
                        </div>
                    </Link>

                </div>
            </div>
        </div>
    );
}






// import styles from '../../styles/courses.module.css';
// import Column from '@/components/column';
// import Image from 'next/image';

// export default function Courses() {
//     return (
//         <div className={styles.courses}>
//             <div className={styles.column}>
//                 <Column />
//             </div>
//             <div className={styles.container}>
//                 <h1>Courses page</h1>
//                 <div className={styles.cardsContainer}>
//                     <div className={styles.card}>
//                         <div className={styles.box}><Image src="/english.svg" alt="English Course" width={116} height={106} /></div>
//                         <div className={styles.info}>
//                             <h2>The English Master Course:</h2>
//                             <p>A Complete English Language Course: English Grammar, Speaking, Pronunciation, and Writing.</p>
//                         </div>
//                     </div>
//                     <div className={styles.card}>
//                         <div className={styles.box}><Image src="/book.svg" alt="English Course" width={116} height={106} /></div>
//                     <div className={styles.info}>
//                             <h2>The English Master Course:</h2>
//                             <p>A Complete English Language Course: English Grammar, Speaking, Pronunciation, and Writing.</p>
//                         </div>
//                     </div>
//                     <div className={styles.card}>
//                         <div className={styles.box}><Image src="/child.svg" alt="English Course" width={116} height={106} /></div>
//                     <div className={styles.info}>
//                             <h2>The English Master Course:</h2>
//                             <p>A Complete English Language Course: English Grammar, Speaking, Pronunciation, and Writing.</p>
//                         </div>
//                     </div>
//                     <div className={styles.card}>
//                         <div className={styles.box}><Image src="/women.svg" alt="English Course" width={116} height={106} /></div>
//                     <div className={styles.info}>
//                             <h2>The English Master Course:</h2>
//                             <p>A Complete English Language Course: English Grammar, Speaking, Pronunciation, and Writing.</p>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }



