import React, { useEffect, useState } from 'react';
import BoxIcon from './BoxIcon/BoxIcon';
import Menu from './Menu/Menu';
import { dataBoxIcon, dataMenu } from './constants';
import styles from './styles.module.scss';
import Logo from '@icons/images/Logo.jpg';
import reLoadIcon from '@icons/svgs/reloadIcon.svg';
import heartIcon from '@icons/svgs/heart.svg';
import cartIcon from '@icons/svgs/cartIcon.svg';
import { useNavigate } from 'react-router-dom';
import { FaSignOutAlt, FaUserCircle } from 'react-icons/fa';

function MyHeader() {
    const {
        containerBoxIcon,
        containerMenu,
        containerHeader,
        containerBox,
        container
    } = styles;

    const navigate = useNavigate();
    const [currentUser, setCurrentUser] = useState(null);

    const handleUserClick = () => {
        if (currentUser?.role === 'admin') {
            navigate('/admin');
        }
    };

    useEffect(() => {
        const userStored = localStorage.getItem('user');
        if (userStored) {
            setCurrentUser(JSON.parse(userStored));
        }
    }, []);

    const handleLogout = () => {
        if (window.confirm('Bạn có chắc muốn đăng xuất?')) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            setCurrentUser(null);
            navigate('/login');
        }
    };

    return (
        <div className={container}>
            <div className={containerHeader}>
                {/* ... (Phần Logo và Menu bên trái giữ nguyên) ... */}
                <div className={containerBox}>
                    <div className={containerBoxIcon}>
                        {dataBoxIcon.map((item, index) => (
                            <BoxIcon
                                key={index}
                                type={item.type}
                                href={item.href}
                            />
                        ))}
                    </div>
                    <div className={containerMenu}>
                        {dataMenu.slice(0, 3).map((item, index) => (
                            <Menu
                                key={index}
                                content={item.content}
                                href={item.href}
                            />
                        ))}
                    </div>
                </div>
                <div>
                    <img
                        src={Logo}
                        alt='Logo'
                        style={{
                            width: '153px',
                            height: '120px',
                            cursor: 'pointer'
                        }}
                        onClick={() => navigate('/')}
                    />
                </div>
                <div className={containerBox}>
                    <div className={containerMenu}>
                        {dataMenu
                            .slice(3, dataMenu.length)
                            .map((item, index) => {
                                if (item.href === '/login' && currentUser)
                                    return null;
                                return (
                                    <Menu
                                        key={index}
                                        content={item.content}
                                        href={item.href}
                                    />
                                );
                            })}

                        {/* 2. CẬP NHẬT PHẦN HIỂN THỊ USER & LOGOUT */}
                        {currentUser && (
                            <div className={styles.userSection}>
                                {/* NÚT USER (ICON + TÊN) */}
                                <button
                                    className={styles.userButton}
                                    onClick={handleUserClick}
                                    title={
                                        currentUser?.role === 'admin'
                                            ? 'Vào trang quản trị Admin'
                                            : 'Tài khoản'
                                    }
                                >
                                    <FaUserCircle size={20} />
                                    <span className={styles.username}>
                                        {currentUser.username}
                                    </span>
                                </button>

                                {/* Nút Logout */}
                                <div
                                    className={styles.logoutBtn}
                                    onClick={handleLogout}
                                    title='Đăng xuất' // Hiện tooltip khi di chuột vào
                                >
                                    <FaSignOutAlt size={22} />
                                </div>
                            </div>
                        )}
                    </div>

                    <div className={containerBoxIcon}>
                        <img
                            width={26}
                            height={26}
                            src={reLoadIcon}
                            alt='reLoadIcon'
                        />
                        <img
                            width={26}
                            height={26}
                            src={heartIcon}
                            alt='heartIcon'
                        />
                        <img
                            width={26}
                            height={26}
                            src={cartIcon}
                            alt='cartIcon'
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MyHeader;
