import React, { useEffect, useState, useRef } from 'react'; // 1. Thêm useRef
import axios from 'axios';
import ProductItem from '@components/ProductItem/ProductItem';
import {
    FaSearch,
    FaFilter,
    FaChevronLeft,
    FaChevronRight
} from 'react-icons/fa';
import styles from './styles.module.scss';

const ShopContainer = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [showCategories, setShowCategories] = useState(false);

    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [keyword, setKeyword] = useState('');
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [sortPrice, setSortPrice] = useState('asc');

    const listRef = useRef(null);

    useEffect(() => {
        fetchCategories();
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [currentPage, selectedCategory, sortPrice]);

    const fetchCategories = async () => {
        try {
            const res = await axios.get(
                'http://localhost:9090/api/public/categories'
            );
            setCategories(res.data);
        } catch (error) {
            console.error('Lỗi DM:', error);
        }
    };

    const fetchProducts = async () => {
        try {
            let url = 'http://localhost:9090/api/public/products';
            const params = {
                page: currentPage,
                size: 6,
                sortBy: 'price',
                sortDir: sortPrice
            };

            if (keyword) {
                url = 'http://localhost:9090/api/public/products/search';
                params.keyword = keyword;
            } else if (selectedCategory) {
                url = `http://localhost:9090/api/public/products/category/${selectedCategory}`;
            }

            const res = await axios.get(url, { params });
            setProducts(res.data.content || []);
            setTotalPages(res.data.totalPages);
        } catch (error) {
            console.error('Lỗi SP:', error);
        }
    };

    // 3. HÀM CUỘN "TẠI CHỖ" (Chỉ cuộn lên đầu danh sách)
    const scrollToList = () => {
        if (listRef.current) {
            listRef.current.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        setSelectedCategory(null);
        setCurrentPage(0);
        fetchProducts();
        scrollToList();
    };

    const handlePageChange = (newPage) => {
        if (newPage >= 0 && newPage < totalPages) {
            setCurrentPage(newPage);
            scrollToList();
        }
    };

    const handleCategoryClick = (id) => {
        setSelectedCategory(id);
        setKeyword('');
        setCurrentPage(0);
        scrollToList();
    };

    return (
        <div className={styles.shopContainer}>
            <div className={styles.sidebar}>
                <div className={styles.filterBox}>
                    <h3>
                        <FaSearch /> Tìm kiếm
                    </h3>
                    <form onSubmit={handleSearch} className={styles.searchForm}>
                        <input
                            type='text'
                            placeholder='Nhập tên sách...'
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                        />
                        <button type='submit'>Tìm</button>
                    </form>
                </div>

                <div className={styles.filterBox}>
                    <div
                        className={styles.dropdownHeader}
                        onClick={() => setShowCategories(!showCategories)}
                    >
                        <h3>
                            <FaFilter /> Danh mục
                        </h3>
                        <span className={showCategories ? styles.rotate : ''}>
                            ▾
                        </span>
                    </div>

                    {showCategories && (
                        <ul className={styles.categoryList}>
                            <li
                                className={
                                    !selectedCategory ? styles.active : ''
                                }
                                onClick={() => handleCategoryClick(null)}
                            >
                                Tất cả sách
                            </li>

                            {categories.map((cat) => (
                                <li
                                    key={cat.id}
                                    className={
                                        selectedCategory === cat.id
                                            ? styles.active
                                            : ''
                                    }
                                    onClick={() => handleCategoryClick(cat.id)}
                                >
                                    {cat.name}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>

            <div className={styles.mainContent} ref={listRef}>
                <div className={styles.headerBar}>
                    <h2>
                        {keyword
                            ? `Kết quả: "${keyword}"`
                            : selectedCategory
                            ? 'Sách theo danh mục'
                            : 'Tất cả sản phẩm'}
                    </h2>
                    <span>
                        Trang {currentPage + 1} / {totalPages}
                    </span>
                </div>

                <div className={styles.gridProduct}>
                    {products.length > 0 ? (
                        products.map((item) => (
                            <div
                                key={item.id}
                                className={styles.productWrapper}
                            >
                                <ProductItem product={item} />
                            </div>
                        ))
                    ) : (
                        <p style={{ padding: '20px', color: '#666' }}>
                            Không tìm thấy sản phẩm phù hợp.
                        </p>
                    )}
                </div>

                {totalPages > 1 && (
                    <div className={styles.pagination}>
                        <button
                            disabled={currentPage === 0}
                            onClick={() => handlePageChange(currentPage - 1)}
                        >
                            <FaChevronLeft /> Trước
                        </button>
                        {[...Array(totalPages)].map((_, index) => (
                            <button
                                key={index}
                                className={
                                    currentPage === index
                                        ? styles.activePage
                                        : ''
                                }
                                onClick={() => handlePageChange(index)}
                            >
                                {index + 1}
                            </button>
                        ))}
                        <button
                            disabled={currentPage + 1 >= totalPages}
                            onClick={() => handlePageChange(currentPage + 1)}
                        >
                            Sau <FaChevronRight />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ShopContainer;
