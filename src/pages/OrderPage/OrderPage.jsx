import { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from './components/ProductCard/ProductCard'
import CreateProductForm from './components/CreateProductForm/CreateProductForm'
import Headerr from './components/Headerr/Headerr'
import Footer from "../HomePage/components/Footer/Footer";
import styles from "./OrderPage.module.css"

function OrderPage() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showCreateForm, setShowCreateForm] = useState(false);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get(
                    "https://torguisam.ru/api/product/oksei-all-products"
                );

                setProducts(response.data.slice(0, 10));
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);
    const refreshProducts = async () => {
        try {
            setLoading(true);
            const response = await axios.get(
                "https://torguisam.ru/api/product/oksei-all-products"
            );
            setProducts(response.data.slice(0, 10));
            setLoading(false);
        } catch (err) {
            console.error("Ошибка при обновлении товаров:", err);
            setError(err.message);
            setLoading(false);
        }
    };

    const handleProductCreated = (newProduct) => {
        refreshProducts();
        setShowCreateForm(false);
    };

    if (loading) return <div className="loading">Загрузка товаров...</div>;

    if (error) return <div className="error">Ошибка: {error}</div>;
    return (
        <div className={styles.app}>

            <Headerr />
            <div className={styles.vse}>
                <h1>Каталог товаров</h1>
                {/* Кнопка для показа/скрытия формы создания товара */}
                <div className={styles.create_product_section}>
                    <button
                        className={styles.toggle_form_button}
                        onClick={() => setShowCreateForm(!showCreateForm)}
                    >
                        {showCreateForm ? "Скрыть форму" : "Создать новый товар"}
                    </button>
                </div>
                {/* Форма создания товара */}
                {showCreateForm && (
                    <CreateProductForm onProductCreated={handleProductCreated} />
                )}
                {/* Сетка карточек товаров */}
                <div className={styles.products_grid}>
                    {/* Перебираем массив товаров и для каждого создаем карточку */}
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    );
}
export default OrderPage;