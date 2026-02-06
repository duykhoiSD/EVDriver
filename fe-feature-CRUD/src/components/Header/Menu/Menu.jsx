import styles from '../styles.module.scss';
import { useNavigate } from 'react-router-dom';
function Menu({ content, href }) {
    const { menu } = styles;
    const navigate = useNavigate(); // Khởi tạo hàm điều hướng

    const handleClick = () => {
        // Nếu có href thì chuyển trang
        if (href) {
            navigate(href);
        }
    };

    return (
        // Thêm sự kiện onClick
        <div className={menu} onClick={handleClick}>
            {content}
        </div>
    );
}

export default Menu;
