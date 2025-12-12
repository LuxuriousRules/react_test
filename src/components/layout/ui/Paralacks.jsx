import { motion, useScroll, useTransform } from "framer-motion";
import dress2 from "../../../assets/images/dress2.jpg"

function ParallaxSection() {
  const { scrollY } = useScroll();

  // Преобразуем скролл в смещение по оси Y
  const y1 = useTransform(scrollY, [0, 500], [0, -100]); // фон двигается медленнее
  const y2 = useTransform(scrollY, [0, 500], [0, -300]); // передний план быстрее

  return (
    <div style={{ height: "50vh", position: "relative" }}>
      {/* Фон */}
      <motion.div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: `url(${dress2}) center/cover no-repeat`,
          y: y1,
        }}
      />
         
      {/* Передний план */}
      <motion.div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: "3rem",
          fontWeight: "bold",
          color: "white",
          y: y2,
        }}
      >
        Fashion Sale
      </motion.div>
    </div>
  );
}

export default ParallaxSection;