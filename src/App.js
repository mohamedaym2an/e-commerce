import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./Layout/Navbar";
import Footer from "./Layout/Footer";
import Home from "./Pages/Home Pages/Home";
import Cart from "./Pages/Cart Page/Cart";
import Wish from "./Pages/Wish List/Wish";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wish />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
