import React from 'react';

import { useParams } from 'react-router-dom';

import { Button, Card } from '@mfe/shared';
import type { User } from '@mfe/shared';

const UserDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  // 실제로는 API에서 데이터를 가져와야 합니다
  const user: User = {
    id: id || '1',
    name: '김철수',
    email: 'kim@example.com',
    role: 'admin',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
  };

  const getRoleBadge = (role: string) => {
    const roleColors = {
      admin: 'bg-red-100 text-red-800',
      manager: 'bg-blue-100 text-blue-800',
      user: 'bg-gray-100 text-gray-800',
    };
    return (
      <span
        className={`px-3 py-1 text-sm font-medium rounded-full ${roleColors[role as keyof typeof roleColors]}`}
      >
        {role}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <Card
        title="사용자 정보"
        headerActions={
          <div className="flex space-x-2">
            <Button
              variant="outline"
              onClick={() => (window.location.href = `/users/${id}/edit`)}
            >
              수정
            </Button>
            <Button variant="outline" onClick={() => window.history.back()}>
              뒤로가기
            </Button>
          </div>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-center space-x-4">
            <div className="h-20 w-20 rounded-full bg-gray-300 flex items-center justify-center">
              <span className="text-2xl font-medium text-gray-700">
                {user.name.charAt(0)}
              </span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{user.name}</h2>
              <p className="text-gray-600">{user.email}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                역할
              </label>
              <div className="mt-1">{getRoleBadge(user.role)}</div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                가입일
              </label>
              <p className="mt-1 text-sm text-gray-900">
                {new Date(user.createdAt).toLocaleDateString('ko-KR')}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                최종 수정일
              </label>
              <p className="mt-1 text-sm text-gray-900">
                {new Date(user.updatedAt).toLocaleDateString('ko-KR')}
              </p>
            </div>
          </div>
        </div>
      </Card>

      <Card title="활동 내역">
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">로그인</p>
              <p className="text-sm text-gray-500">2024-01-15 14:30</p>
            </div>
            <span className="text-sm text-green-600">성공</span>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">프로필 수정</p>
              <p className="text-sm text-gray-500">2024-01-12 09:15</p>
            </div>
            <span className="text-sm text-blue-600">완료</span>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">비밀번호 변경</p>
              <p className="text-sm text-gray-500">2024-01-10 16:45</p>
            </div>
            <span className="text-sm text-blue-600">완료</span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default UserDetail;
