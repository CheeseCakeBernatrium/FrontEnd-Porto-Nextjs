import React from 'react';
import styles from '../../styles/home.module.css';
import Link from 'next/link';
import Button from '../../components/button';

export default function Home(){
    return(
        <div className={styles.contentDiv}>
            <div id="home-page" className={styles.homePage}>
                <h1>Hello! :D</h1>
                <img src="profile-pic.jpg" alt="profile pic goes here"/>
                <p>This is Martin and Welcome to the Portfolio Page</p>
                <p>Use the navbar to explore other pages.</p>
            </div>
            <div id="description-page" className={styles.descriptionPage}>
                <h1>Some Things About Lil' Ol' Me :3</h1>
                <p>I'm a computer science student. I'm decent at making stuff by coding.</p>
                <p>Other than that, I'm proficient in English. Do arts in my free time.</p>
                <p>Also, I like to edit videos and play video games.</p>
            </div>
            <div id="creations-page" className={styles.creationsPage}>
                <h1>Here are some of my creations :P</h1>
                <div className={styles.creationsGrid}>
                    <img src="profile-pic.jpg" alt="profile pic goes here"/>
                    <img src="profile-pic.jpg" alt="profile pic goes here"/>
                    <img src="profile-pic.jpg" alt="profile pic goes here"/>
                </div>
            </div>
            <div id="contacts-page" className={styles.contactsPage}>
                <h1>Use These To Contact Me :L</h1>
                <Link href="https://www.instagram.com/cahyadimartin007_?igsh=cWNzbzVpcHByYTI2"><Button label="Instagram"/></Link>
                <Link href="/phone-number"><Button label="Whatsapp"/></Link>
            </div>
        </div>
    );
}