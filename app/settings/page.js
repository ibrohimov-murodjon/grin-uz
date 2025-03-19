"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useProfile } from "../context/ProfileContext";
import styles from "../../styles/settings.module.css";
import Image from "next/image";

export default function Settings() {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { profileImage, setProfileImage } = useProfile();
  const fileInputRef = useRef(null);

// Загрузка значений и подписка на изменения
useEffect(() => {
  // Функция для обновления состояния
  const updateValues = () => {
    const storedName = localStorage.getItem('name') || '';
    const storedEmail = localStorage.getItem('email') || '';
    const storedPassword = localStorage.getItem('password') || '';
    const storedImage = localStorage.getItem("profileImage");

    setName(storedName);
    setEmail(storedEmail);
    setPassword(storedPassword);
    if (storedImage) {
      setProfileImage(storedImage);
    }
  };

  // Первоначальная загрузка
  updateValues();

  // Обработчик для изменений из других вкладок
  const handleStorageChange = (e) => {
    if (e.key === 'name' || e.key === 'email' || e.key === 'password' || e.key === "profileImage") {
      updateValues();
    }
  };

  window.addEventListener('storage', handleStorageChange);

  // Отписка при размонтировании
  return () => {
    window.removeEventListener('storage', handleStorageChange);
  };
}, []);

const handleNameChange = (e) => {
  const value = e.target.value;
  setName(value);
  localStorage.setItem('name', value);
};

const handleEmailChange = (e) => {
  const value = e.target.value;
  setEmail(value);
  localStorage.setItem('email', value);
};

const handlePasswordChange = (e) => {
  const value = e.target.value;
  setPassword(value);
  localStorage.setItem('password', value);
};
  
const handleForm = () => {
  handlePasswordChange();
  handleEmailChange();
  handleNameChange();
}

const handleImageChange = (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onloadend = () => {
      const imageURL = reader.result;
      setProfileImage(imageURL);
      localStorage.setItem("profileImage", imageURL);
    };
    reader.readAsDataURL(file);
  }
};

const handleDeletePhoto = () => {
  setProfileImage("/Guy.png");
  localStorage.removeItem("profileImage");
};

  return (
    <div className={styles.settings}>
      <div className={styles.container}>
        <h1>Profile Settings</h1>
        <div className={styles.settings}>
          <Image alt="profile" className={styles.guyImg} src={profileImage} width={100} height={100} />

          <input 
            type="file" 
            accept="image/*" 
            ref={fileInputRef} 
            className={styles.hiddenInput} 
            onChange={handleImageChange} 
            style={{ display: "none" }}
          />

          <button className={styles.button} onClick={() => fileInputRef.current.click()}>
            Change photo
          </button>
          <button className={styles.button2} onClick={handleDeletePhoto}>
            Delete photo
          </button>
        </div>

        <div className={styles.profile}>
          <form id="loginForm" className={styles.form} onSubmit={handleForm}>
            <div className={styles.inputText}>Name</div>
            <input
              type="text"
              placeholder={name}
              value={name}
              onChange={handleNameChange}
              required
            />
            <div className={styles.inputText}>Email</div>
            <input
              type="email"
              placeholder={email}
              value={email}
              onChange={handleEmailChange}
              required
            />
            <div className={styles.inputText}>Password</div>
            <input
              type="password"
              placeholder={password}
              value={password}
              onChange={handlePasswordChange}
              required
            />
            <button className={styles.save} type="submit">Save changes</button>
          </form>
        </div>
      </div>
    </div>
  );
}







// "use client";
// import { useState, useRef, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { useProfile } from "../context/ProfileContext";
// import styles from "../../styles/settings.module.css";
// import Image from "next/image";

// export default function Settings() {

//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const { profileImage, setProfileImage } = useProfile();
//   const fileInputRef = useRef(null);

// // Загрузка значений и подписка на изменения
// useEffect(() => {
//   // Функция для обновления состояния
//   const updateValues = () => {
//     const storedName = localStorage.getItem('name') || '';
//     const storedEmail = localStorage.getItem('email') || '';
//     const storedPassword = localStorage.getItem('password') || '';

//     setName(storedName);
//     setEmail(storedEmail);
//     setPassword(storedPassword);
//   };

//   // Первоначальная загрузка
//   updateValues();

//   // Обработчик для изменений из других вкладок
//   const handleStorageChange = (e) => {
//     if (e.key === 'name' || e.key === 'email' || e.key === 'password') {
//       updateValues();
//     }
//   };

//   window.addEventListener('storage', handleStorageChange);

//   // Отписка при размонтировании
//   return () => {
//     window.removeEventListener('storage', handleStorageChange);
//   };
// }, []);

// const handleNameChange = (e) => {
//   const value = e.target.value;
//   setName(value);
//   localStorage.setItem('name', value);
// };

// const handleEmailChange = (e) => {
//   const value = e.target.value;
//   setEmail(value);
//   localStorage.setItem('email', value);
// };

// const handlePasswordChange = (e) => {
//   const value = e.target.value;
//   setPassword(value);
//   localStorage.setItem('password', value);
// };
  
// const handleForm = () => {
//   handlePasswordChange();
//   handleEmailChange();
//   handleNameChange();
// }

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const imageURL = URL.createObjectURL(file);
//       setProfileImage(imageURL); 
//     }
//   };

 
//   const handleDeletePhoto = () => {
//     setProfileImage("/Guy.png");
//   };

//   return (
//     <div className={styles.settings}>
//       <div className={styles.container}>
//         <h1>Profile Settings</h1>
//         <div className={styles.settings}>
//           <Image alt="profile" className={styles.guyImg} src={profileImage} width={100} height={100} />

//           <input 
//             type="file" 
//             accept="image/*" 
//             ref={fileInputRef} 
//             className={styles.hiddenInput} 
//             onChange={handleImageChange} 
//             style={{ display: "none" }}
//           />

//           <button className={styles.button} onClick={() => fileInputRef.current.click()}>
//             Change photo
//           </button>
//           <button className={styles.button2} onClick={handleDeletePhoto}>
//             Delete photo
//           </button>
//         </div>

//         <div className={styles.profile}>
//           <form id="loginForm" className={styles.form} onSubmit={handleForm}>
//             <div className={styles.inputText}>Name</div>
//             <input
//               type="text"
//               placeholder={name}
//               value={name}
//               onChange={handleNameChange}
//               required
//             />
//             <div className={styles.inputText}>Email</div>
//             <input
//               type="email"
//               placeholder={email}
//               value={email}
//               onChange={handleEmailChange}
//               required
//             />
//             <div className={styles.inputText}>Password</div>
//             <input
//               type="password"
//               placeholder={password}
//               value={password}
//               onChange={handlePasswordChange}
//               required
//             />
//             <button className={styles.save} type="submit">Save changes</button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }
