import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { FaLayerGroup, FaBoxOpen, FaSignOutAlt, FaHome } from 'react-icons/fa';
import './AdminStyles.scss';

const AdminLayout = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div className='admin-layout'>
            <div className='sidebar'>
                <h3>ADMIN PANEL</h3>
                <ul className='nav-links'>
                    <li>
                        <NavLink
                            to='/admin/categories'
                            className={({ isActive }) =>
                                isActive ? 'active' : ''
                            }
                        >
                            <FaLayerGroup /> Quản lý Danh mục
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to='/admin/products'
                            className={({ isActive }) =>
                                isActive ? 'active' : ''
                            }
                        >
                            <FaBoxOpen /> Quản lý Sản phẩm
                        </NavLink>
                    </li>
                </ul>

                <NavLink to='/' className='home-btn'>
                    <FaHome style={{ marginRight: '8px' }} /> Về trang chủ
                </NavLink>
                <button onClick={handleLogout} className='logout-btn'>
                    <FaSignOutAlt style={{ marginRight: '8px' }} /> Đăng xuất
                </button>
            </div>
            <div className='main-content'>
                <Outlet />
            </div>
        </div>
    );
};

export default AdminLayout;
