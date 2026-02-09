import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import Home from './Pages/Home';
import Cart from './Pages/Cart';
import Menu from './Pages/Menu';
import Contact from './Pages/Contact';
import Signin from './Pages/Signin';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Checkout from './Pages/Checkout';
import Order from './Pages/Order';

function App() {
  const [openPopup, setOpenPopup] = useState(false);

  return (
    <BrowserRouter>

      {/* Pass openPopup trigger to Navbar */}
      <Navbar openPopup={() => setOpenPopup(true)} />

      <Routes>
        <Route path="/" element={<Home openPopup={() => setOpenPopup(true)} />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/menu" element={<Menu />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/checkout' element={<Checkout />} />
        <Route path='/order' element={<Order />} />
      </Routes>

      <Footer />

      {/* POPUP HERE */}
      {openPopup && <Signin close={() => setOpenPopup(false)} />}
    </BrowserRouter>
  );
}

export default App;
