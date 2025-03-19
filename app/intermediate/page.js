"use client";

import { useState } from "react";
import styles from "../../styles/intermediate.module.css";
// import Column from "@/components/column";
import Image from "next/image";
import copy from "../../public/copy.svg";
import time from "../../public/time.svg";
import thumb from "../../public/thumb.svg";
import dynamic from "next/dynamic";

const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

const lessons = [
    { id: 1, url: "https://www.youtube.com/embed/NzTEZgFEr9k?", title: "Lesson 1" },
    { id: 2, url: "https://www.youtube.com/embed/tLULIzOj-Ew?si=404B770YDBtkupbC", title: "Lesson 2" },
    { id: 3, url: "https://www.youtube.com/embed/J09NUmXEJuY?si=gf3RJGKWvX3yQNU8", title: "Lesson 3" },
    { id: 4, url: "https://www.youtube.com/embed/evgnQgCVJSI?si=jcks-J_J4yiGFH9y", title: "Lesson 3" },
    { id: 5, url: "https://www.youtube.com/embed/sCiG6rlk2Bc?si=4u_8QgcEG4asUWzI", title: "Lesson 3" },
    { id: 6, url: "https://www.youtube.com/embed/F5ea6GC843g?si=LOmLADgrFTXMkbnb", title: "Lesson 3" },
    { id: 7, url: "https://www.youtube.com/embed/J09NUmXEJuY?si=gf3RJGKWvX3yQNU8", title: "Lesson 3" },
    { id: 8, url: "https://www.youtube.com/embed/abc456?", title: "Lesson 3" },
    { id: 9, url: "https://www.youtube.com/embed/abc456?", title: "Lesson 3" },
    { id: 10, url: "https://www.youtube.com/embed/abc456?", title: "Lesson 3" },
    { id: 11, url: "https://www.youtube.com/embed/abc456?", title: "Lesson 3" },
    { id: 12, url: "https://www.youtube.com/embed/abc456?", title: "Lesson 3" },
    { id: 13, url: "https://www.youtube.com/embed/abc456?", title: "Lesson 3" },
    { id: 14, url: "https://www.youtube.com/embed/abc456?", title: "Lesson 3" },
    { id: 15, url: "https://www.youtube.com/embed/abc456?", title: "Lesson 3" },
    { id: 16, url: "https://www.youtube.com/embed/abc456?", title: "Lesson 3" },
    { id: 17, url: "https://www.youtube.com/embed/abc456?", title: "Lesson 3" },
    { id: 18, url: "https://www.youtube.com/embed/abc456?", title: "Lesson 3" },
    { id: 19, url: "https://www.youtube.com/embed/abc456?", title: "Lesson 3" },
    { id: 20, url: "https://www.youtube.com/embed/abc456?", title: "Lesson 3" },
    { id: 21, url: "https://www.youtube.com/embed/abc456?", title: "Lesson 3" },
    { id: 22, url: "https://www.youtube.com/embed/abc456?", title: "Lesson 3" },
    { id: 23, url: "https://www.youtube.com/embed/abc456?", title: "Lesson 3" },
    { id: 24, url: "https://www.youtube.com/embed/abc456?", title: "Lesson 3" },
    { id: 25, url: "https://www.youtube.com/embed/abc456?", title: "Lesson 3" },
    { id: 26, url: "https://www.youtube.com/embed/abc456?", title: "Lesson 3" },
    { id: 27, url: "https://www.youtube.com/embed/abc456?", title: "Lesson 3" },
];

export default function InterCourse() {
    const [currentLesson, setCurrentLesson] = useState(0);

    const handleNext = () => {
        if (currentLesson < lessons.length - 1) {
            setCurrentLesson(currentLesson + 1);
        }
    };

    const handlePrev = () => {
        if (currentLesson > 0) {
            setCurrentLesson(currentLesson - 1);
        }
    };

    return (
        <div className={styles.InterCourse}>
            {/* <Column /> */}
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
                        <p>intermediate</p>
                        </div>
                    </div>
                </div>
                <div className={styles.video}>
                    <ReactPlayer
                        className={styles.player}
                        url={lessons[currentLesson].url}
                        controls
                        width="100%"
                        height="100%"
                    />
                    <div className={styles.steps}>
                        <button 
                            className={styles.stepOne} 
                            onClick={handlePrev} 
                            disabled={currentLesson === 0}
                        >
                            Prev Lesson
                        </button>
                        <span className={styles.span}>{currentLesson + 1}/{lessons.length}</span>
                        <button 
                            className={styles.step} 
                            onClick={handleNext} 
                            disabled={currentLesson === lessons.length - 1}
                        >
                            Next Step
                        </button>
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














// "use client";

// import styles from '../../styles/Beginner.module.css';
// import Column from '@/components/column';
// import Image from 'next/image'; 
// import copy from '../../public/copy.svg';
// import time from '../../public/time.svg';
// import thumb from '../../public/thumb.svg';
// import dynamic from 'next/dynamic';

// const ReactPlayer = dynamic(() => import('react-player'), { ssr: false });

// export default function BeginnerCourse() {
//     return (
//         <div className={styles.BeginnerCourse}>
//                 <Column />
//             <div className={styles.container}>
//                 <div className={styles.info}>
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
//                      <ReactPlayer
//                         className={styles.player}
//                         url="https://www.youtube.com/embed/NzTEZgFEr9k?"
//                         controls
//                         width="100%"
//                         height="100%"
//                     />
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
