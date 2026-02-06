import Button from '../Button/Button';
import styles from './styles.module.scss';

function Banner() {
    const { container, content, title, des } = styles;
    return (
        <div className={container}>
            <div className={content}>
                <h1 className={title}>Welcome to Online Book Store</h1>
                <div className={des}>Embrace the Joy of Reading.</div>

                <Button content={'Go to shop'} />
            </div>
        </div>
    );
}

export default Banner;
