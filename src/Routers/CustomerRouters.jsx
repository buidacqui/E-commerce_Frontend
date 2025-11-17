import React from 'react'
import { Route } from 'react-router-dom'
import { Routes } from 'react-router-dom'
import Navigation from '../Customer/components/Navigation/Navigation'
import Product from '../Customer/components/Product/Product'
import Cart from '../Customer/components/Cart/Cart'
import Footer from '../Customer/components/Footer/Footer'
import HomePage from '../Customer/pages/HomePage/HomePage'
import ProductDetails from '../Customer/components/ProductDetails/ProductDetails'
import Checkout from '../Customer/components/Checkout/Checkout'
import Order from '../Customer/components/Order/Order'
import OrderDetails from '../Customer/components/Order/OrderDetails'
import PaymentSuccess from '../Customer/components/Payment/PaymentSuccess'
import OrderSummary from '../Customer/components/Checkout/OrderSummary'
import ProfilePage from '../Customer/Auth/ProfilePage'
const CustomerRouters = () => {
  return (
    <div>
  <div>
    <Navigation />
  </div>
  <Routes>
    <Route path='login' element={<HomePage/>}></Route>
    <Route path='register' element={<HomePage/>}></Route>

    <Route path='/' element={<HomePage/>}></Route>
    <Route path='/cart' element={<Cart/>}></Route>
    <Route path='/:lavelOne/:lavelTwo/:lavelThree' element={<Product/>}></Route>
    <Route path='/product/:productId' element={<ProductDetails/>}></Route>
    <Route path='/checkout' element={<Checkout />}></Route>
    <Route path='/account/order' element={<Order />}></Route>
    <Route path='/order/:orderId' element={<OrderDetails />}></Route>
    <Route path='/Payment/:orderId' element={<PaymentSuccess />}></Route>
    <Route path="/order-summary" element={<OrderSummary />} />
    <Route path="/payment-success/:orderId" element={<PaymentSuccess />} />
    <Route path="/Auth/ProfilePage" element={<ProfilePage />} />


  </Routes>
  <div>
    <Footer />
  </div>
</div>

  )
}

export default CustomerRouters