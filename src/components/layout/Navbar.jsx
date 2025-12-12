import { Link } from "react-router-dom";
import styles from "./Navbar.module.scss";
import { useState } from "react";
import {motion} from "framer-motion";

function Navbar() {

  const chars = ["C", "O", "C", "A", "!", "N", "E"];
  const [open, setOpen] = useState(false);

  return (
    <nav className={styles.Navbar}>
      <div
        className={`${styles.Navbar__burger} ${open ? styles.open : ""}`}
        onClick={() => setOpen(!open)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
       
       <div className={styles.Navbar__logo}>
        {chars.map((char,index) => (
          <motion.span
          key={index}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.5 }}  
          >
            {char}
          </motion.span>
        ))}
        
       
       </div>

      <ul className={`${styles.Navbar__links} ${open ? styles.show : ""}`}>
        <li><Link to="/">Main</Link></li>
        <li><Link to="/shop">Shop</Link></li>
        <li><Link to="/faq">Faq</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;