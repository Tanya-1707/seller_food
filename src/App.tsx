import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./layouts/Layout";
import HomePage from "./pages/homepage/HomePage";
import LandingPage from "./pages/landingpage/LandingPage";
import DetailPage from "./pages/detailpage/DetailPage";
import CartPage from "./pages/cartpage/CartPage";
import Coupons from "./pages/coupons/Coupons";
import PaymentOptions from "./pages/paymentoptions/PaymentOptions";
import ListPage from "./pages/listPage/ListPage";
import CategoryList from "./pages/categorylist/CategoryList";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/HomePage" element={<HomePage />} />
            <Route path="/DetailPage" element={<DetailPage />} />
            <Route path="/ListPage" element={<ListPage />} />
            <Route path="/CategoryList" element={<CategoryList />} />
            <Route path="/CartPage" element={<CartPage />} />
            <Route path="/Coupons" element={<Coupons />} />
            <Route path="/PaymentOptions" element={<PaymentOptions />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </>
  );
};

export default App;
