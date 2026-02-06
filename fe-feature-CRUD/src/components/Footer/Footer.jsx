import React from 'react';
import styles from './styles.module.scss'; // Sẽ tạo ở bước 2
import { FaFacebook, FaGithub, FaGlobe } from 'react-icons/fa';

function MyFooter() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                {/* Cột 1: Thông tin nhóm */}
                <div className={styles.column}>
                    <h3>NHÓM 6 - OJT PROJECT</h3>
                    <p>FPT University, Ho Chi Minh City</p>
                </div>

                {/* Cột 2: Liên hệ */}
                <div className={styles.column}>
                    <h3>LIÊN HỆ</h3>
                    <p>Hotline: <strong>0987 654 321</strong></p>
                    <p>Email: group6@gmail.com</p>
                    <p>Địa chỉ: Lô E2a-7, Đường D1, Khu Công nghệ cao, P.Long Thạnh Mỹ, TP. Thủ Đức</p>
                </div>

                {/* Cột 3: Mạng xã hội */}
                <div className={styles.column}>
                    <h3>KẾT NỐI</h3>
                    <div className={styles.socials}>
                        <FaFacebook size={24} />
                        <FaGithub size={24} />
                        <FaGlobe size={24} />
                    </div>
                </div>
            </div>

            <div className={styles.copyright}>
                © 2026 Online Shop. Developed by Group 6.
            </div>
        </footer>
    );
}

export default MyFooter;