import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import MainLayout from '@components/Layout/Layout';
import {
    FaShoppingCart,
    FaArrowLeft,
    FaBookOpen,
    FaBarcode
} from 'react-icons/fa';
import styles from './styles.module.scss'; // Chúng ta sẽ tạo file này ở bước 2

const ProductDetail = () => {
    const { id } = useParams(); // Lấy ID sách từ URL (ví dụ: /product/1 -> id = 1)
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const DEFAULT_IMAGE =
        'https://www.netabooks.vn/Data/Sites/1/Product/31071/de-men-phieu-luu-ky-1.jpg';

    const imageSrc = product?.imageUrl || DEFAULT_IMAGE;

    useEffect(() => {
        const fetchDetail = async () => {
            try {
                // Gọi API lấy chi tiết sản phẩm theo ID
                const res = await axios.get(
                    `http://localhost:9090/api/public/products/${id}`
                );
                setProduct(res.data);
                setLoading(false);
            } catch (error) {
                console.error('Lỗi tải chi tiết sản phẩm:', error);
                setLoading(false);
            }
        };
        fetchDetail();
    }, [id]);

    if (loading)
        return (
            <MainLayout>
                <div style={{ padding: '50px', textAlign: 'center' }}>
                    Đang tải dữ liệu...
                </div>
            </MainLayout>
        );

    if (!product)
        return (
            <MainLayout>
                <div style={{ padding: '50px', textAlign: 'center' }}>
                    <h3>Không tìm thấy sản phẩm!</h3>
                    <button
                        onClick={() => navigate('/')}
                        style={{ cursor: 'pointer', padding: '10px 20px' }}
                    >
                        Về trang chủ
                    </button>
                </div>
            </MainLayout>
        );

    return (
        <MainLayout>
            <div className={styles.container}>
                <button className={styles.backBtn} onClick={() => navigate(-1)}>
                    <FaArrowLeft /> Quay lại
                </button>

                <div className={styles.productWrapper}>
                    {/* Cột Trái: Ảnh Bìa */}
                    <div className={styles.imageSection}>
                        <img
                            src={imageSrc}
                            alt={product.name}
                            className={styles.mainImage}
                        />
                    </div>

                    {/* Cột Phải: Thông tin chi tiết */}
                    <div className={styles.infoSection}>
                        <h1 className={styles.productName}>{product.name}</h1>

                        <div className={styles.metaData}>
                            <span>
                                Tác giả: <strong>{product.author}</strong>
                            </span>
                            <span className={styles.divider}>|</span>
                            <span>
                                Nhà xuất bản:{' '}
                                <strong>{product.publisher}</strong>
                            </span>
                        </div>

                        <div className={styles.price}>
                            {new Intl.NumberFormat('vi-VN', {
                                style: 'currency',
                                currency: 'VND'
                            }).format(product.price)}
                        </div>

                        <div className={styles.descriptionBox}>
                            <h3>Mô tả sản phẩm:</h3>
                            <p>
                                {product.description ||
                                    'Chưa có mô tả cho sách này.'}
                            </p>
                        </div>

                        <div className={styles.specs}>
                            <div className={styles.specItem}>
                                <FaBookOpen /> Số trang: {product.numberOfPages}
                            </div>
                            <div className={styles.specItem}>
                                <FaBarcode /> Loại bìa: {product.bookType}
                            </div>
                        </div>

                        <div className={styles.actions}>
                            <button className={styles.addToCartBtn}>
                                <FaShoppingCart /> Thêm vào giỏ hàng
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

export default ProductDetail;
