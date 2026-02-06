import React from 'react';
import MyHeader from '@components/Header/Header';
import Banner from '@components/Banner/Bannner';
import ShopContainer from '@components/ShopContainer/ShopContainer';
import MyFooter from '@components/Footer/Footer';

function HomePage() {
    return (
        // 1. QUAN TRỌNG: Wrapper bao toàn bộ trang phải có min-height 100vh
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh' // Chiều cao tối thiểu bằng màn hình
        }}>

            <MyHeader />

            {/* 2. Phần nội dung chính (Banner + Shop) */}
            {/* flex: 1 giúp phần này tự giãn ra chiếm hết khoảng trống, đẩy Footer xuống đáy */}
            <div style={{ flex: 1 }}>
                <Banner />

                {/* Container chứa Shop */}
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
                    <ShopContainer />
                </div>
            </div>

            {/* 3. Footer nằm ngoài cùng, tự động bị đẩy xuống đáy */}
            <MyFooter />

        </div>
    );
}

export default HomePage;