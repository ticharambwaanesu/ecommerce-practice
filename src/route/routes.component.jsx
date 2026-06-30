import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Homepage from '../pages/Homepage/homepage.component.jsx';
import Shoppage from '../shop/shop.jsx';
import SignInAndSignUp from '../sign and out/sign-in and-sign-up.component.jsx';
import Header from '../Header/header.component.jsx';
import Checkout from '../forms/check_out/checkout.jsx';
import CollectionPage from '../Components/Collection/collection.component.jsx';

const AppRoutes = () => {
  return (
    <div>
      <Header />
      <Routes>
        <Route path='/' element={<Homepage />} />
        <Route path='/Shop' element={<Shoppage />} />
        <Route path='/Shop/:collectionId' element={<CollectionPage />} />
        <Route path='/signin' element={<SignInAndSignUp />} />
        <Route path='/checkout' element={<Checkout />} />
      </Routes>
    </div>
  );
};

export default AppRoutes;
