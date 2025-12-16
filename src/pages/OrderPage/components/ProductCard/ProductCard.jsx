import styles from './ProductCard.module.css'
import { motion, AnimatePresence } from "framer-motion";

function ProductCard({ product }) {

    return (
        <section className={styles.example_section}>
            <motion.div
                className="scroll-box"
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                <div className={styles.product_card}>
                    {/* Изображение товара */}
                    <div className={styles.product_image}>
                        <img src={product.image} alt={product.name} />
                    </div>
                    {/* Информация о товаре */}
                    <div className={styles.product_info}>
                        {/* ID товара */}
                        <span className={styles.product_id}>ID: {product.id}</span>
                        {/* Название товара */}
                        <h3 className={styles.product_name}>{product.name}</h3>
                        {/* Описание товара */}
                        <p className={styles.product_description}>
                            {/* Обрезаем длинное описание до 150 символов */}
                            {product.description && product.description.length > 150
                                ? product.description.substring(0, 150) + "..."
                                : product.description || "Описание отсутствует"}
                        </p>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
export default ProductCard;
