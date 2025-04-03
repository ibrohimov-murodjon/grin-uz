import Link from "next/link"
import Image from "next/image"
import Profile from "../profile/profile"
import logo from '../../public/logo.svg'
import styles from '../../styles/header.module.css'

export default function Header() {
    return(
      <div className={styles.container}>
        <div className={styles.header}>
              <Link className={styles.name} href='/dashboard'>
                <div className={styles.logo}>
                    <Image className={styles.icon} src={logo} alt="logo" />
                    <h1 style={{ margin: 0}}>rin.uz</h1>
                </div>
              </Link>
              <div className={styles.profile}>
              <Profile imageUrl="../../public/Guy.jpg" />
              </div>
            </div>
          </div>
    )
}