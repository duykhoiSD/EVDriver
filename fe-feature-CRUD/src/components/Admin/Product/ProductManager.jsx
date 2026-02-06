import React, { useEffect, useState } from 'react';
import axiosClient from '../../../services/axiosClient';
import { FaEdit, FaTrash, FaPlus, FaTimes } from 'react-icons/fa';
import '../AdminStyles.scss';

const ProductManager = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    // 1. SỬA LẠI KHỞI TẠO: Để chuỗi rỗng '' để hiện placeholder
    const [formData, setFormData] = useState({
        name: '',
        price: '', // Sửa 0 -> ''
        stockQuantity: '', // Sửa 0 -> ''
        author: '',
        publisher: '',
        bookType: '',
        numberOfPages: '', // Sửa 0 -> ''
        description: '',
        categoryId: '',
        imageUrl: '',
        publicationDate: ''
    });

    const [uploading, setUploading] = useState(false);

    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await axiosClient.get('/public/products?size=100');
            setProducts(res.data.content || []);
        } catch (error) {
            console.error('Lỗi tải SP:', error);
        }
    };

    const fetchCategories = async () => {
        try {
            const res = await axiosClient.get('/public/categories');
            setCategories(res.data || []);
        } catch (error) {
            console.error('Lỗi tải DM:', error);
        }
    };

    // 2. LOGIC CHẶN SỐ ÂM (Cho phép chuỗi rỗng để xóa hết)
    const handleChange = (e) => {
        const { name, value } = e.target;
        const numberFields = ['price', 'stockQuantity', 'numberOfPages'];

        if (numberFields.includes(name)) {
            // Nếu giá trị không phải rỗng VÀ nhỏ hơn 0 thì chặn
            if (value !== '' && Number(value) < 0) return;
        }

        setFormData({ ...formData, [name]: value });
    };

    // Chặn ký tự đặt biệt (-, +, e)
    const blockInvalidChar = (evt) =>
        ['e', 'E', '+', '-'].includes(evt.key) && evt.preventDefault();

    const uploadImageToCloudinary = async (file) => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', 'book_upload');

        const res = await fetch(
            'https://api.cloudinary.com/v1_1/detiultsa/image/upload',
            {
                method: 'POST',
                body: formData
            }
        );

        const data = await res.json();

        if (!data.secure_url) {
            throw new Error('Upload thất bại');
        }

        return data.secure_url;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (!formData.categoryId) {
                alert('Vui lòng chọn danh mục!');
                return;
            }

            // ÉP KIỂU ĐÚNG CHO BE
            const payload = {
                ...formData,
                price: formData.price === '' ? null : Number(formData.price),
                stockQuantity: Number(formData.stockQuantity),
                numberOfPages: Number(formData.numberOfPages),
                categoryId: Number(formData.categoryId)
            };

            if (editingId) {
                await axiosClient.put(`/admin/products/${editingId}`, payload);
                alert('Cập nhật thành công!');
            } else {
                await axiosClient.post('/admin/products', payload);
                alert('Thêm mới thành công!');
            }

            resetForm();
            fetchProducts();
        } catch (error) {
            console.error(error);
            alert(error.response?.data || 'Có lỗi xảy ra');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Bạn chắc chắn muốn xóa sách này?')) {
            try {
                await axiosClient.delete(`/admin/products/${id}`);
                fetchProducts();
            } catch (error) {
                alert('Lỗi khi xóa');
            }
        }
    };

    const handleEdit = (product) => {
        setEditingId(product.id);
        setFormData({
            name: product.name,
            price: product.price,
            stockQuantity: product.stockQuantity,
            author: product.author,
            publisher: product.publisher,
            bookType: product.bookType,
            numberOfPages: product.numberOfPages,
            description: product.description || '',
            categoryId: product.category?.id || '',
            imageUrl: product.imageUrl || '',
            publicationDate: product.publicationDate || ''
        });
        window.scrollTo(0, 0);
    };

    // 3. RESET FORM VỀ RỖNG
    const resetForm = () => {
        setFormData({
            name: '',
            price: '',
            stockQuantity: '',
            author: '',
            publisher: '',
            bookType: '',
            numberOfPages: '',
            description: '',
            categoryId: '',
            imageUrl: '',
            publicationDate: ''
        });
        setEditingId(null);
    };

    return (
        <div className='category-manager'>
            <h2>Quản lý Sách</h2>

            <div className='card'>
                <form onSubmit={handleSubmit} className='product-form-grid'>
                    <div className='form-row'>
                        <input
                            className='input-style'
                            name='name'
                            placeholder='Tên sách'
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                        <select
                            className='input-style'
                            name='categoryId'
                            value={formData.categoryId}
                            onChange={handleChange}
                            required
                        >
                            <option value=''>-- Chọn Danh Mục --</option>
                            {categories.map((c) => (
                                <option key={c.id} value={c.id}>
                                    {c.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className='form-row'>
                        <input
                            type='number'
                            className='input-style'
                            name='price'
                            placeholder='Giá tiền'
                            value={formData.price}
                            onChange={handleChange}
                            min='0'
                            onKeyDown={blockInvalidChar}
                            required
                        />
                        <input
                            type='number'
                            className='input-style'
                            name='stockQuantity'
                            placeholder='Số lượng tồn'
                            value={formData.stockQuantity}
                            onChange={handleChange}
                            min='0'
                            onKeyDown={blockInvalidChar}
                            required
                        />
                    </div>

                    <div className='form-row'>
                        <input
                            className='input-style'
                            name='author'
                            placeholder='Tác giả'
                            value={formData.author}
                            onChange={handleChange}
                            required
                        />
                        <input
                            className='input-style'
                            name='publisher'
                            placeholder='Nhà xuất bản'
                            value={formData.publisher}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className='form-row'>
                        <input
                            className='input-style'
                            name='bookType'
                            placeholder='Loại bìa'
                            value={formData.bookType}
                            onChange={handleChange}
                            required
                        />
                        <input
                            type='number'
                            className='input-style'
                            name='numberOfPages'
                            placeholder='Số trang'
                            value={formData.numberOfPages}
                            onChange={handleChange}
                            min='0'
                            onKeyDown={blockInvalidChar}
                            required
                        />
                    </div>

                    <div className='form-row'>
                        <input
                            type='date'
                            className='input-style'
                            name='publicationDate'
                            value={formData.publicationDate}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <textarea
                        className='input-style'
                        name='description'
                        placeholder='Mô tả sách...'
                        value={formData.description}
                        onChange={handleChange}
                        rows='3'
                        style={{ width: '100%', marginTop: '10px' }}
                    />

                    {/* UPLOAD ẢNH */}
                    <div style={{ marginTop: '10px' }}>
                        <input
                            type='file'
                            accept='image/*'
                            onChange={async (e) => {
                                const file = e.target.files[0];
                                if (!file) return;

                                try {
                                    setUploading(true);
                                    const imageUrl =
                                        await uploadImageToCloudinary(file);
                                    setFormData((prev) => ({
                                        ...prev,
                                        imageUrl
                                    }));
                                } catch (err) {
                                    alert('Upload ảnh thất bại');
                                } finally {
                                    setUploading(false);
                                }
                            }}
                        />
                    </div>

                    {uploading && <p>Đang upload ảnh...</p>}

                    {formData.imageUrl && (
                        <img
                            src={formData.imageUrl}
                            alt='preview'
                            style={{
                                width: '120px',
                                marginTop: '10px',
                                borderRadius: '6px',
                                border: '1px solid #ddd'
                            }}
                        />
                    )}

                    <div style={{ marginTop: '15px' }}>
                        <button type='submit' className='btn-primary'>
                            {editingId ? (
                                <>
                                    <FaEdit /> Cập nhật
                                </>
                            ) : (
                                <>
                                    <FaPlus /> Thêm mới
                                </>
                            )}
                        </button>
                        {editingId && (
                            <button
                                type='button'
                                className='btn-secondary'
                                style={{ marginLeft: '10px' }}
                                onClick={resetForm}
                            >
                                <FaTimes /> Hủy
                            </button>
                        )}
                    </div>
                </form>
            </div>

            <div className='card' style={{ padding: 0 }}>
                <table className='custom-table'>
                    <thead>
                        <tr>
                            <th>STT</th>
                            <th>Ảnh</th>
                            <th>Thông tin sách</th>
                            <th>Giá & Kho</th>
                            <th>Danh mục</th>
                            <th className='text-center'>Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((p, index) => (
                            <tr key={p.id}>
                                <td>#{index + 1}</td>
                                <td>
                                    {p.imageUrl && (
                                        <img
                                            src={p.imageUrl}
                                            alt={p.name}
                                            style={{
                                                width: '50px',
                                                borderRadius: '4px'
                                            }}
                                        />
                                    )}
                                </td>
                                <td>
                                    <div
                                        style={{
                                            fontWeight: 'bold',
                                            color: '#333'
                                        }}
                                    >
                                        {p.name}
                                    </div>
                                    <small style={{ color: '#666' }}>
                                        {p.author} - {p.publisher}
                                    </small>
                                </td>
                                <td>
                                    <div>
                                        {Number(p.price).toLocaleString()} đ
                                    </div>
                                    <small>Kho: {p.stockQuantity}</small>
                                </td>
                                <td>
                                    <span className='badge'>
                                        {p.category?.name || 'N/A'}
                                    </span>
                                </td>
                                <td>
                                    <div className='action-buttons center'>
                                        <button
                                            className='btn-edit'
                                            onClick={() => handleEdit(p)}
                                        >
                                            <FaEdit />
                                        </button>
                                        <button
                                            className='btn-delete'
                                            onClick={() => handleDelete(p.id)}
                                        >
                                            <FaTrash />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ProductManager;
