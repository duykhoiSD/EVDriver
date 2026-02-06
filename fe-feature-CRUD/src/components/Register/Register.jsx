import React, { useState } from 'react';
import styles from './Register.module.scss';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState("");
    const [errorMsg, setErrorMsg] = useState('');

    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setErrorMsg('');

        if (password !== confirmPassword) {
            setErrorMsg('Mật khẩu nhập lại không khớp');
            return;
        }

        try {
            const response = await axios.post(
                'http://localhost:9090/api/auth/register',
                { username, password, confirmPassword }
            );

            alert(response.data.message);
            navigate('/login');

        } catch (error) {
            if (error.response?.data?.message) {
                setErrorMsg(error.response.data.message);
            } else {
                setErrorMsg('Không thể kết nối đến Server');
            }
        }
    };


    return (
        <div className={styles.RegisterContainer}>
            <form className={styles.RegisterForm} onSubmit={handleRegister}>
                <h2>Đăng Ký</h2>

                {errorMsg && <p style={{ color: 'red', textAlign: 'center' }}>{errorMsg}</p>}

                <div className={styles.inputGroup}>
                    <label>Username</label>
                    <input
                        type="text"
                        placeholder="Nhập username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label>Mật khẩu</label>
                    <input
                        type="password"
                        placeholder="Nhập mật khẩu"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label>Nhập lại mật khẩu</label>
                    <input
                        type="password"
                        placeholder="Nhập lại mật khẩu"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                    />
                </div>

                <button type="submit" className={styles.loginButton}>
                    Đăng Ký
                </button>
            </form>

        </div>
    );
};

export default Register;