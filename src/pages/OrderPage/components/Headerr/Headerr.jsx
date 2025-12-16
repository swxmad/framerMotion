import styles from './Headerr.module.css'
import { Link } from 'react-router-dom'

function Headerr() {
  return (
    <>
      <div className={styles.headerr}>
          <Link to="/"><p className={styles.all}>All Bouquets</p></Link>
          <p className={styles.ex}>Explore our complete collection of handcrafted bouquets.</p>
      </div>
    </>
  )
}

export default Headerr
