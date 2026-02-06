import React, { useState } from 'react';
import styles from './Login.module.scss';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [errorMsg, setErrorMsg] = useState('');

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setErrorMsg('');

        try {
            const response = await axios.post(
                'http://localhost:9090/api/auth/login',
                { username, password }
            );

            localStorage.setItem('token', response.data.token);
            localStorage.setItem(
                'user',
                JSON.stringify({
                    username: response.data.username,
                    role: response.data.role
                })
            );

            const role = response.data.role;
            navigate(role === 'ADMIN' ? '/admin/categories' : '/');

        } catch (error) {
            if (error.response?.data?.message) {
                setErrorMsg(error.response.data.message);
            } else {
                setErrorMsg('Không thể kết nối đến Server');
            }
        }
    };

    return (
        <div className={styles.loginContainer}>
            <form className={styles.loginForm} onSubmit={handleLogin}>
                <h2>Đăng Nhập</h2>

                {errorMsg && (
                    <p className={styles.errorText}>{errorMsg}</p>
                )}

                <div className={styles.inputGroup}>
                    <label>Username</label>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label>Mật khẩu</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <button type="submit" className={styles.loginButton}>
                    Đăng nhập
                </button>
                <p className={styles.registerText}>
                    Don't have an account yet?{' '}
                    { }
                    <Link to="/register" style={{ color: 'blue', cursor: 'pointer', textDecoration: 'underline' }}>
                        Register now
                    </Link>
                </p>
            </form>

        </div>
    );
};

export default Login;
