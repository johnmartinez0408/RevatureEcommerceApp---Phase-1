
import './App.css';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import HomePage from './components/Pages/Home/HomePage';
import Navbar from './components/Common/Navbar';
import ProductsPage from './components/Pages/Products/ProductsPage';
import ProductDetailsPage from './components/Pages/ProductDetails/ProductDetailsPage';

function App() {
  return (
    <div style={{ minHeight:"800px"}}>
        <Navbar/>
        <div className='container'>
          {/* <HomePage/> */}
          <ProductsPage/>
          {/* <ProductDetailsPage/> */}
        </div>
    </div>
    
  );
}

export default App;
