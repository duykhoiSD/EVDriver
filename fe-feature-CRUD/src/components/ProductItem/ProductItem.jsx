import React from 'react';
import styles from './styles.module.scss';
import reLoadIcon from '@icons/svgs/reloadIcon.svg';
import heartIcon from '@icons/svgs/heart.svg';
import cartIcon from '@icons/svgs/cartIcon.svg';
import { Link } from 'react-router-dom';

function ProductItem({ product }) {
    const {
        boxImg,
        showImgWhenHover,
        showFncWhenHover,
        boxIcon,
        title,
        priceCl
    } = styles;

    if (!product) return null;

    const DEFAULT_IMAGE =
        'https://www.netabooks.vn/Data/Sites/1/Product/31071/de-men-phieu-luu-ky-1.jpg';

    const imageSrc = product.imageUrl || DEFAULT_IMAGE;

    return (
        <div style={{ padding: '10px' }}>
            <div className={boxImg}>
                <Link to={`/product/${product.id}`}>
                    <img src={imageSrc} alt={product.name} />
                    <img
                        src={imageSrc}
                        alt={product.name}
                        className={showImgWhenHover}
                    />
                </Link>

                <div className={showFncWhenHover}>
                    <div className={boxIcon}>
                        <img src={cartIcon} alt='Cart' />
                    </div>
                    <div className={boxIcon}>
                        <img src={heartIcon} alt='Heart' />
                    </div>
                    <div className={boxIcon}>
                        <img src={reLoadIcon} alt='Reload' />
                    </div>
                    <div className={boxIcon}>
                        <img src={cartIcon} alt='View' />
                    </div>
                </div>
            </div>

            <div className={title}>
                <Link
                    to={`/product/${product.id}`}
                    style={{ textDecoration: 'none', color: 'inherit' }}
                >
                    {product.name}
                </Link>
            </div>
            <div className={priceCl}>
                {new Intl.NumberFormat('vi-VN', {
                    style: 'currency',
                    currency: 'VND'
                }).format(product.price)}
            </div>
        </div>
    );
}

export default ProductItem;
