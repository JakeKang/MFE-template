import React from 'react';

import { Route, Routes } from 'react-router-dom';

import { Button, Header } from '@mfe/shared';

import UserDetail from './pages/UserDetail';
import UserForm from './pages/UserForm';
import UserList from './pages/UserList';

const UserApp: React.FC = () => {
  return (
    <div className="space-y-6">
      <Header
        title="사용자 관리"
        subtitle="사용자 정보를 관리하고 조회할 수 있습니다"
        actions={
          <Button onClick={() => (window.location.href = '/users/new')}>
            새 사용자 추가
          </Button>
        }
      />

      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/new" element={<UserForm />} />
        <Route path="/:id" element={<UserDetail />} />
        <Route path="/:id/edit" element={<UserForm />} />
      </Routes>
    </div>
  );
};

export default UserApp;
