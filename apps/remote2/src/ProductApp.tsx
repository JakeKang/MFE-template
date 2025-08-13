import React from 'react';

import { Route, Routes } from 'react-router-dom';

import { Button, Header } from '@mfe/shared';

import ProductDetail from './pages/ProductDetail';
import ProductForm from './pages/ProductForm';
import ProductList from './pages/ProductList';

const ProductApp: React.FC = () => {
  return (
    <div className="space-y-6">
      <Header
        title="상품 관리"
        subtitle="상품 카탈로그를 관리하고 조회할 수 있습니다"
        actions={
          <Button onClick={() => (window.location.href = '/products/new')}>
            새 상품 등록
          </Button>
        }
      />

      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/new" element={<ProductForm />} />
        <Route path="/:id" element={<ProductDetail />} />
        <Route path="/:id/edit" element={<ProductForm />} />
      </Routes>
    </div>
  );
};

export default ProductApp;
