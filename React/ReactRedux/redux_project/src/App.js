import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header from './feature/admin/component/Header';
import Dashboard from './feature/admin/pages/Dashboard';
import Footer from './feature/admin/component/Footer';
import Add_category from './feature/admin/pages/Add_category';
import Manage_category from './feature/admin/pages/Manage_category';
import Add_product from './feature/admin/pages/Add_product';
import Manage_product from './feature/admin/pages/Manage_product';

function App() {
  return (
    <div>
      <BrowserRouter>
        <ToastContainer></ToastContainer>
        <Routes>
          <Route path="/" element={<> <Header /><Dashboard /><Footer /> </>}></Route>
          <Route path="/add_category" element={<> <Header /><Add_category /><Footer /> </>}></Route>
          <Route path="/manage_category" element={<> <Header /><Manage_category /><Footer /> </>}></Route>
          <Route path="/add_product" element={<> <Header /><Add_product /><Footer /> </>}></Route>
          <Route path="/manage_product" element={<> <Header /><Manage_product /><Footer /> </>}></Route>
        </Routes>
      </BrowserRouter>
      
    </div>
  );
}

export default App;
