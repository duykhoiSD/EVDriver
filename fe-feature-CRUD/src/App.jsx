import { Routes, Route } from 'react-router-dom';
import HomePage from '@components/HomePage/HomePage';
import Login from './components/Login/Login';
import AdminLayout from './components/Admin/AdminLayout'; // Import Layout
import CategoryManager from './components/Admin/Category/CategoryManager';
import Register from './components/Register/Register';
import ProductManager from './components/Admin/Product/ProductManager';
import ProductDetail from './components/ProductDetail/ProductDetail';
function App() {
    return (
        <div className='App'>
            <Routes>
                {/* Đường dẫn cho khách */}
                <Route path='/' element={<HomePage />} />
                <Route path='/login' element={<Login />} />

                {/* --- BỔ SUNG DÒNG NÀY --- */}
                <Route path='/register' element={<Register />} />

                {/* Đường dẫn cho Admin */}
                <Route path='/admin' element={<AdminLayout />}>
                    <Route path='categories' element={<CategoryManager />} />
                </Route>
                <Route path='/admin' element={<AdminLayout />}>
                    <Route path='categories' element={<CategoryManager />} />
                    {/* Thêm dòng này */}
                    <Route path='products' element={<ProductManager />} />
                </Route>
                <Route path='/product/:id' element={<ProductDetail />} />
            </Routes>
        </div>
    );
}

export default App;
