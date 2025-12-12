import styles from "./Loading.module.scss";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";

function LoadingBanner() {
  const h1motion = "COCA!NE";
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence >
      {loading && (
        <motion.div
          className={styles["Loading__banner"]}
          initial={{ scale: 1, opacity: 1 }}   // старт
          animate={{ scale: 1, opacity: 1 }}   // появление
          exit={{ scale: 0.8, opacity: 0 }}    // плавное исчезновение
          transition={{ duration: 1 }}
        >
          <h1 className={styles["Loading__title"]}>
            {h1motion.split("").map((char, index) => (
              <motion.span
                key={index}
                initial={{ y: -600, opacity: 0 }}   // старт сверху
                animate={{ y: 0, opacity: 1 }}     // падение вниз
                transition={{
                  duration: 0.5,
                  delay: index * 0.2,              // задержка для каждой буквы
                  type: "spring",
                  stiffness: 120
                }}
                style={{ display: "inline-block" }}
              >
                {char}
              </motion.span>
            ))}
          </h1>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default LoadingBanner;

































