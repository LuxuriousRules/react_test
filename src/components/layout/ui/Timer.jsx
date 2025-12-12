import { useState, useEffect } from "react";
import styles from "../ui/Timer.module.scss"


function DiscountTimer() {
  // Устанавливаем дату окончания акции (например, завтра в 23:59)
  const deadline = new Date("2025-12-31T23:59:59").getTime();

  const [timeLeft, setTimeLeft] = useState(deadline - Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(deadline - Date.now());
    }, 1000);

    return () => clearInterval(interval); // очистка таймера при размонтировании
  }, [deadline]);

  if (timeLeft <= 0) {
    return <h2> Акция завершена!</h2>;
  }

  // вычисляем дни, часы, минуты, секунды
  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);

  return (
    <div className={styles.timerBanner}>
      <h1>Fashion Sale</h1>
      <p className={styles.timerBanner__subtitle}>Until the Sale Ends</p>
      <div className={styles.timerBanner__data}>
        {days}д {hours}ч {minutes}м {seconds}с
      </div>
    </div>
  );
}

export default DiscountTimer;