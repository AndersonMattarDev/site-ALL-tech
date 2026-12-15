import styles from './styles/Footer.module.css'
import {FaFacebook, FaInstagram, FaLinkedin} from 'react-icons/fa'

function Footer() {
  return(
    <div className={styles.FooterWrapper}>
      <footer className={styles.Footer}>
      <ul>
        <li><a href="https://www.facebook.com/profile.php?id=100088499396412" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebook /></a></li>
        <li><a href="https://www.instagram.com/alltechsolutionsbrasil/" target="_blank" rel="noopener noreferrer" aria-label="Instagram da AllTech"><FaInstagram /></a></li>
        <li><a href="https://www.linkedin.com/in/anderson-moreno-mattar-05347b257/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a></li>
      </ul>
      <p><span>Powered by AllTech-Anderson Mattar</span> &copy; {new Date().getFullYear()}</p>
    </footer>
    </div>
    
  )
};

export default Footer;