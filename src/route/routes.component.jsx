import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from '../Header/header.component.jsx';

// Lazy-loaded route pages — each gets its own JS chunk
const Homepage = lazy(() => import('../pages/Homepage/homepage.component.jsx'));
const Shoppage = lazy(() => import('../shop/shop.jsx'));
const SignInAndSignUp = lazy(() => import('../sign and out/sign-in and-sign-up.component.jsx'));
const Checkout = lazy(() => import('../forms/check_out/checkout.jsx'));
const CollectionPage = lazy(() => import('../Components/Collection/collection.component.jsx'));

const AppRoutes = () => {
  return (
    <div>
      <Header />
      <Suspense fallback={<div style={{ textAlign: 'center', padding: '4rem', fontSize: '1.2rem' }}>Loading…</div>}>
        <Routes>
          <Route path='/' element={<Homepage />} />
          <Route path='/Shop' element={<Shoppage />} />
          <Route path='/Shop/:collectionId' element={<CollectionPage />} />
          <Route path='/signin' element={<SignInAndSignUp />} />
          <Route path='/checkout' element={<Checkout />} />
        </Routes>
      </Suspense>
    </div>
  );
};

export default AppRoutes;
