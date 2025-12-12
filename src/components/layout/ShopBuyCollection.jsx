import dress1 from "../../assets/images/dress.jpg"
import coca1 from "../../assets/images/coca1.jpg";
import styles from "../layout/ShopCollection.module.scss"

function ShopBuyCollection () {


return(
    <div className={styles.collection}>
        <h1 className={styles.collection__title} data-aos="zoom-in">Shop By Collection</h1>
        <img className={styles.collection__img} src={dress1} alt="dressPink" data-aos="fade-up"/>
        <img className={styles.collection__img} src={coca1} alt="dressRed" data-aos="fade-up"/>


    </div>
    
);

}

export default ShopBuyCollection;