import styles from '../../styles/courses.module.css';
import Link from 'next/link';
import beginner from '../../public/courses/beginner.jpg';
import book from '../../public/courses/book.jpg';
import kid from '../../public/courses/kid.jpg';
import teacher from '../../public/courses/teacher.svg';

export default function Courses() {
    return (
        <div className={styles.courses}>
            <div className={styles.container}>
                <h1>Courses</h1>
                <div className={styles.cardsContainer}>
                    <Link href='/Beginner' className={styles.card}>
                        <img 
                            className={styles.image} 
                            src={beginner.src} 
                            alt="English Course" 
                            width={116} 
                            height={106} 
                            loading="eager"
                        />
                        <div className={styles.info}>
                            <h2>English Master Course</h2>
                            <p>Learn grammar, pronunciation, and writing skills.</p>
                        </div>
                    </Link>
                    <Link href='/Elementary' className={styles.card}>
                        <img 
                            className={styles.image} 
                            src={book.src} 
                            alt="English Course" 
                            width={116} 
                            height={106}
                            loading="eager" 
                        />
                        <div className={styles.info}>
                            <h2>Elementary</h2>
                            <p>A Complete English Language Course: English Grammar, Speaking, Pronunciation, and Writing.</p>
                        </div>
                    </Link>
                    <Link href='/PreIntermediate' className={styles.card}>
                        <img 
                            className={styles.image} 
                            src={kid.src} 
                            alt="English Course" 
                            width={116} 
                            height={106} 
                            loading="eager"
                        />
                        <div className={styles.info}>
                            <h2>Pre-intermediate</h2>
                            <p>A Complete English Language Course: English Grammar, Speaking, Pronunciation, and Writing.</p>
                        </div>
                    </Link>
                    <Link href='/intermediate' className={styles.card}>
                        <img 
                            className={styles.image} 
                            src={teacher.src} 
                            alt="English Course" 
                            width={116} 
                            height={106} 
                            
                        />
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
// import Image from 'next/image';
// import beginner from '../../public/courses/beginner.svg';
// import book from '../../public/courses/book.svg';
// import kid from '../../public/courses/kid.svg';
// import teacher from '../../public/courses/teacher.svg';
// import Link from 'next/link';


// export default function Courses() {
//     return (
//         <div className={styles.courses}>
//             <div className={styles.container}>
//                 <h1>Courses</h1>
//                 <div className={styles.cardsContainer}>
//                     <Link href='/Beginner' className={styles.card}>
//                         <Image className={styles.image} src={beginner} alt="English Course" width={116} height={106} />
//                         <div className={styles.info}>
//                             <h2>English Master Course</h2>
//                             <p>Learn grammar, pronunciation, and writing skills.</p>
//                         </div>
//                     </Link>
//                     <Link href='/Elementary' className={styles.card}>
//                     <Image className={styles.image} src={book} alt="English Course" width={116} height={106} />
//                     <div className={styles.info}>
//                             <h2>Elementary</h2>
//                             <p>A Complete English Language Course: English Grammar, Speaking, Pronunciation, and Writing.</p>
//                         </div>
//                     </Link>
//                     <Link href='/PreIntermediate' className={styles.card}>
//                     <Image className={styles.image} src={kid} alt="English Course" width={116} height={106} />
//                     <div className={styles.info}>
//                             <h2>Pre-intermediate</h2>
//                             <p>A Complete English Language Course: English Grammar, Speaking, Pronunciation, and Writing.</p>
//                         </div>
//                     </Link>
//                     <Link href='/intermediate' className={styles.card}>
//                     <Image className={styles.image} src={teacher} alt="English Course" width={116} height={106} />
//                     <div className={styles.info}>
//                             <h2>Intermediate</h2>
//                             <p>A Complete English Language Course: English Grammar, Speaking, Pronunciation, and Writing.</p>
//                         </div>
//                     </Link>

//                 </div>
//             </div>
//         </div>
//     );
// }
