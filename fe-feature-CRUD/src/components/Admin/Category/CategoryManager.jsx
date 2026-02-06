import React, { useEffect, useState } from 'react';
import axiosClient from '../../../services/axiosClient';
import { FaEdit, FaTrash, FaPlus, FaTimes, FaInbox } from 'react-icons/fa'; // Icon đẹp

const CategoryManager = () => {
    const [categories, setCategories] = useState([]);
    const [formData, setFormData] = useState({ name: '' });
    const [editingId, setEditingId] = useState(null);

    // READ
    const fetchCategories = async () => {
        try {
            const response = await axiosClient.get('/public/categories');
            setCategories(response.data);
        } catch (error) {
            console.error('Lỗi tải danh mục:', error);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    // CREATE & UPDATE
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await axiosClient.put(
                    `/admin/categories/${editingId}`,
                    formData
                );
                alert('Cập nhật thành công!');
            } else {
                await axiosClient.post('/admin/categories', formData);
                alert('Thêm mới thành công!');
            }
            setFormData({ name: '' });
            setEditingId(null);
            fetchCategories();
        } catch (error) {
            alert(error.response?.data?.message || 'Có lỗi xảy ra');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Bạn chắc chắn muốn xóa?')) {
            try {
                await axiosClient.delete(`/admin/categories/${id}`);
                fetchCategories();
            } catch (error) {
                alert('Không thể xóa (có thể do danh mục đang chứa sản phẩm)');
            }
        }
    };

    const handleEdit = (category) => {
        setFormData({ name: category.name });
        setEditingId(category.id);
    };

    return (
        <div className='category-manager'>
            <h2>Quản lý Danh mục</h2>

            {/* CARD 1: FORM NHẬP LIỆU */}
            <div className='card'>
                <form onSubmit={handleSubmit} className='input-group'>
                    <div className='input-wrapper'>
                        <input
                            type='text'
                            placeholder='Nhập tên danh mục (ví dụ: Sách kinh tế)...'
                            value={formData.name}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    name: e.target.value
                                })
                            }
                            required
                        />
                    </div>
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
                            onClick={() => {
                                setEditingId(null);
                                setFormData({ name: '' });
                            }}
                        >
                            <FaTimes /> Hủy
                        </button>
                    )}
                </form>
            </div>

            {/* CARD 2: BẢNG DỮ LIỆU */}
            <div className='card' style={{ padding: 0, overflow: 'hidden' }}>
                {categories.length > 0 ? (
                    <table className='custom-table'>
                        <thead>
                            <tr>
                                <th
                                    style={{
                                        width: '100px',
                                        textAlign: 'center'
                                    }}
                                >
                                    STT
                                </th>
                                <th>Tên Danh mục</th>
                                <th
                                    style={{
                                        width: '150px',
                                        textAlign: 'center'
                                    }}
                                >
                                    Hành động
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {categories.map((cat, index) => (
                                <tr key={cat.id}>
                                    <td
                                        style={{
                                            textAlign: 'center',
                                            fontWeight: 'bold',
                                            color: '#666'
                                        }}
                                    >
                                        #{index + 1}
                                    </td>
                                    <td>{cat.name}</td>
                                    <td>
                                        <div
                                            className='action-buttons'
                                            style={{ justifyContent: 'center' }}
                                        >
                                            <button
                                                className='btn-edit'
                                                onClick={() => handleEdit(cat)}
                                                title='Sửa'
                                            >
                                                <FaEdit />
                                            </button>
                                            <button
                                                className='btn-delete'
                                                onClick={() =>
                                                    handleDelete(cat.id)
                                                }
                                                title='Xóa'
                                            >
                                                <FaTrash />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    // EMPTY STATE KHI KHÔNG CÓ DỮ LIỆU
                    <div className='empty-state'>
                        <FaInbox size={48} color='#e5e7eb' />
                        <p>Chưa có danh mục nào. Hãy thêm mới!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CategoryManager;
