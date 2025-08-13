import React, { Suspense } from 'react';

import { Route, Routes } from 'react-router-dom';

import { Header, Sidebar } from '@mfe/shared';

import LoadingSpinner from './components/LoadingSpinner';
import HomePage from './pages/HomePage';

// 동적으로 마이크로 앱들을 로드
const UserApp = React.lazy(() => import('remote1/UserApp'));
const ProductApp = React.lazy(() => import('remote2/ProductApp'));

const sidebarItems = [
  { id: 'home', label: '홈', href: '/' },
  { id: 'users', label: '사용자 관리', href: '/users' },
  { id: 'products', label: '상품 관리', href: '/products' },
];

function App() {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar items={sidebarItems} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          title="마이크로프론트엔드 데모"
          subtitle="Module Federation을 사용한 MFE 아키텍처"
        />
        <main className="flex-1 overflow-y-auto p-6">
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/users/*" element={<UserApp />} />
              <Route path="/products/*" element={<ProductApp />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </div>
  );
}

export default App;
