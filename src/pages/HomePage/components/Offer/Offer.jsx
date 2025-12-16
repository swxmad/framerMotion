import styles from './Offer.module.css'
import { Link } from 'react-router-dom'

function Offer() {
    return (
        <>
            <div className={styles.offer}>
                <div className={styles.hour}>Special Offer</div>
                <p>Enjoy 20% Off Your First Bouquet!</p>
               <Link to="/OrderPage"><button>Order Bouquet</button></Link>
            </div>
        </>
    )
}

export default Offer
