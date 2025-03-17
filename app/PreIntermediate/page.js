"use client";

import styles from '../../styles/PreIntermediate.module.css';
import Column from '@/components/column';
import Image from 'next/image'; 
import copy from '../../public/copy.svg';
import time from '../../public/time.svg';
import thumb from '../../public/thumb.svg';
import dynamic from 'next/dynamic';

const ReactPlayer = dynamic(() => import('react-player'), { ssr: false });

export default function PreIntermediate() {
    return (
        <div className={styles.PreIntermediate}>
                <Column />
            <div className={styles.container}>
                <div className={styles.info}>
                    <h1>The English Master Course</h1>
                    <div className={styles.buttons}>
                        <div className={styles.lessons}>
                        <Image alt='copy' src={copy}></Image>
                        <p>18 Lesson</p>
                        </div>
                        <div className={styles.time}>
                        <Image alt='time' src={time}></Image>
                        <p>1h 30m</p>
                        </div>
                        <div className={styles.level}>
                        <Image alt='thumb' src={thumb}></Image>
                        <p>Beginner</p>
                        </div>
                    </div>
               </div>
                <div className={styles.video}>
                     <ReactPlayer
                        className={styles.player}
                        url="https://www.youtube.com/embed/NzTEZgFEr9k?"
                        controls
                        width="100%"
                        height="100%"
                    />
                    <div className={styles.steps}>
                        <button className={styles.stepOne}>Prev Lesson</button>
                        <span className={styles.span}>5/27</span>
                        <button className={styles.step}>Next Step</button>
                    </div>
                </div>
                <div className={styles.section}>
                    <h2>Course materials</h2>
                    <p>149 sections - 722 lectures - Total duration 43 h 8 min</p>
                    <div className={styles.sections}>
                        <div className={styles.getting}>
                            <a href='#'>Getting Started</a>
                            <span>34 min</span>
                        </div>
                        <div style={{ width: '100%', height: '1px', backgroundColor: '#ccc', margin: '16px 0' }} />
                        <div className={styles.getting}>
                            <a href='#'>How English Works</a>
                            <span>21 min</span>
                        </div>
                        <div style={{ width: '100%', height: '1px', backgroundColor: '#ccc', margin: '16px 0' }} />
                        <div className={styles.getting}>
                            <a href='#'>English Grammar Section</a>
                            <span>43 min</span>
                        </div>
                        <div style={{ width: '100%', height: '1px', backgroundColor: '#ccc', margin: '16px 0' }} />
                        <div className={styles.getting}>
                            <a href='#'>Verb Tenses</a>
                            <span>9 min</span>
                        </div>
                        <div style={{ width: '100%', height: '1px', backgroundColor: '#ccc', margin: '16px 0' }} />
                        <div className={styles.getting}>
                            <a href='#'>Simple Present Tense</a>
                            <span>12 min</span>
                        </div>
                        <div style={{ width: '100%', height: '1px', backgroundColor: '#ccc', margin: '16px 0' }} />
                        <div className={styles.getting}>
                            <a href='#'>Verb Conjugation</a>
                            <span>54 min</span>
                        </div>
                        <div style={{ width: '100%', height: '1px', backgroundColor: '#ccc', margin: '16px 0' }} />
                        <div className={styles.getting}>
                            <a href='#'>Subject-Verb Agreement</a>
                            <span>34 min</span>
                        </div>
                        <div style={{ width: '100%', height: '1px', backgroundColor: '#ccc', margin: '16px 0' }} />
                    </div>
                </div>

            </div>
        </div>
    );
}











// import styles from '../../styles/child.module.css';
// import Column from '@/components/column';
// import Image from 'next/image';
// import copy from '../../public/copy.svg';
// import time from '../../public/time.svg';
// import thumb from '../../public/thumb.svg';

// export default function ChildCourse() {
//     return (
//         <div className={styles.ChildCourse}>
//                 <Column />
//             <div className={styles.container}>
//             <div className={styles.info}>
//                     <h1>The English Master Course</h1>
//                     <div className={styles.buttons}>
//                         <div className={styles.lessons}>
//                         <Image alt='copy' src={copy}></Image>
//                         <p>18 Lesson</p>
//                         </div>
//                         <div className={styles.time}>
//                         <Image alt='time' src={time}></Image>
//                         <p>1h 30m</p>
//                         </div>
//                         <div className={styles.level}>
//                         <Image alt='thumb' src={thumb}></Image>
//                         <p>Beginner</p>
//                         </div>
//                     </div>
//                </div>
//                 <div className={styles.video}>
//                     <iframe 
//                         width="100%" 
//                         height="600" 
//                         src="https://www.youtube.com/embed/NzTEZgFEr9k?si=JwzHnBEEQesLaQke" 
//                         title="YouTube video player" 
//                         frameBorder="0"
//                         allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
//                         allowFullScreen>
//                     </iframe>
//                     <div className={styles.steps}>
//                         <button className={styles.stepOne}>Prev Lesson</button>
//                         <span className={styles.span}>5/27</span>
//                         <button className={styles.step}>Next Step</button>
//                     </div>
//                 </div>
//                 <div className={styles.section}>
//                     <h2>Course materials</h2>
//                     <p>149 sections - 722 lectures - Total duration 43 h 8 min</p>
//                     <div className={styles.sections}>
//                         <div className={styles.getting}>
//                             <a href='#'>Getting Started</a>
//                             <span>34 min</span>
//                         </div>
//                         <div style={{ width: '100%', height: '1px', backgroundColor: '#ccc', margin: '16px 0' }} />
//                         <div className={styles.getting}>
//                             <a href='#'>How English Works</a>
//                             <span>21 min</span>
//                         </div>
//                         <div style={{ width: '100%', height: '1px', backgroundColor: '#ccc', margin: '16px 0' }} />
//                         <div className={styles.getting}>
//                             <a href='#'>English Grammar Section</a>
//                             <span>43 min</span>
//                         </div>
//                         <div style={{ width: '100%', height: '1px', backgroundColor: '#ccc', margin: '16px 0' }} />
//                         <div className={styles.getting}>
//                             <a href='#'>Verb Tenses</a>
//                             <span>9 min</span>
//                         </div>
//                         <div style={{ width: '100%', height: '1px', backgroundColor: '#ccc', margin: '16px 0' }} />
//                         <div className={styles.getting}>
//                             <a href='#'>Simple Present Tense</a>
//                             <span>12 min</span>
//                         </div>
//                         <div style={{ width: '100%', height: '1px', backgroundColor: '#ccc', margin: '16px 0' }} />
//                         <div className={styles.getting}>
//                             <a href='#'>Verb Conjugation</a>
//                             <span>54 min</span>
//                         </div>
//                         <div style={{ width: '100%', height: '1px', backgroundColor: '#ccc', margin: '16px 0' }} />
//                         <div className={styles.getting}>
//                             <a href='#'>Subject-Verb Agreement</a>
//                             <span>34 min</span>
//                         </div>
//                         <div style={{ width: '100%', height: '1px', backgroundColor: '#ccc', margin: '16px 0' }} />
//                     </div>
//                 </div>

//             </div>
//         </div>
//     );
// }
