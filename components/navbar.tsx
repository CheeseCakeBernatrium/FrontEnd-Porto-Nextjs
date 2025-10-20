import styles from '../styles/navbar.module.css';
import Button from './button';
import Link from 'next/link';

export default function Navbar(){
    return(
        <div className={styles.navbarPrimary}>
            <Link href="#home-page"><Button label="Home"/></Link>
            <Link href="#description-page"><Button label="Description"/></Link>
            <Link href="#creations-page"><Button label="Creations"/></Link>
            <Link href="#contacts-page"><Button label="Contacts"/></Link>
        </div>
    );
}