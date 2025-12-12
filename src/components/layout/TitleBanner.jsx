import styles from "./TitleBanner.module.scss";
import { Link } from "react-router-dom";
import {motion} from "framer-motion";

function TitleBanner () {

const MotionLink = motion(Link);


 return(
    <>
    <div className={styles.titleBanner}>
        <video className={styles.titleBanner__video}
         autoPlay 
         muted 
         loop 
        playsInline 
        >
         <source  src="./banner.mp4" type="video/mp4"/>
        </video>    
    </div>
         <div className={styles.mainGroup}>
          <p className={styles.mainGroup__subtitle}>limited sale</p>
          <h1 className={styles.mainGroup__title}> <span>Spring</span>/<span>Summer</span><span >2026</span></h1>
          <p className={styles.mainGroup__description}>All the spring 2026 Ready-to-Wear<span className={styles["mainGroup__description--highlight"]}> fashion show</span></p>
          <MotionLink to="/shop" className={styles.mainGroup__link}
          whileTap={{ scale: 0.9, color: "rgb(254, 201, 254)"  }}>
           Buy Now
           </MotionLink>
         </div>
         </>
 );

}

export default TitleBanner;