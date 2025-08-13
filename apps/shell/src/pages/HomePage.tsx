import React from 'react';

import { Button, Card } from '@mfe/shared';

const HomePage: React.FC = () => {
  const stats = [
    {
      label: '총 사용자',
      value: '1,234',
      change: '+12%',
      changeType: 'positive',
    },
    { label: '총 상품', value: '567', change: '+8%', changeType: 'positive' },
    {
      label: '월 매출',
      value: '₩12,345,678',
      change: '+15%',
      changeType: 'positive',
    },
    { label: '활성 세션', value: '89', change: '-3%', changeType: 'negative' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">대시보드</h1>
        <p className="mt-2 text-gray-600">
          마이크로프론트엔드 아키텍처의 통합된 대시보드입니다.
        </p>
      </div>

      {/* 통계 카드들 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="text-center">
            <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
            <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
            <div
              className={`text-xs mt-2 ${
                stat.changeType === 'positive'
                  ? 'text-green-600'
                  : 'text-red-600'
              }`}
            >
              {stat.change}
            </div>
          </Card>
        ))}
      </div>

      {/* 기능 소개 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card
          title="사용자 관리"
          headerActions={
            <Button
              variant="outline"
              size="sm"
              onClick={() => (window.location.href = '/users')}
            >
              바로가기
            </Button>
          }
        >
          <p className="text-gray-600 mb-4">
            사용자 목록을 조회하고 관리할 수 있습니다. 사용자 정보 수정, 권한
            관리 등의 기능을 제공합니다.
          </p>
          <div className="flex space-x-2">
            <Button size="sm">사용자 목록</Button>
            <Button variant="outline" size="sm">
              새 사용자 추가
            </Button>
          </div>
        </Card>

        <Card
          title="상품 관리"
          headerActions={
            <Button
              variant="outline"
              size="sm"
              onClick={() => (window.location.href = '/products')}
            >
              바로가기
            </Button>
          }
        >
          <p className="text-gray-600 mb-4">
            상품 카탈로그를 관리할 수 있습니다. 상품 등록, 수정, 재고 관리 등의
            기능을 제공합니다.
          </p>
          <div className="flex space-x-2">
            <Button size="sm">상품 목록</Button>
            <Button variant="outline" size="sm">
              새 상품 등록
            </Button>
          </div>
        </Card>
      </div>

      {/* 기술 스택 정보 */}
      <Card title="기술 스택">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-lg font-semibold text-blue-600">React 18</div>
            <div className="text-sm text-gray-600">UI 라이브러리</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-lg font-semibold text-green-600">Vite</div>
            <div className="text-sm text-gray-600">빌드 도구</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-lg font-semibold text-purple-600">
              Module Federation
            </div>
            <div className="text-sm text-gray-600">MFE 통합</div>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <div className="text-lg font-semibold text-orange-600">
              TypeScript
            </div>
            <div className="text-sm text-gray-600">타입 안전성</div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default HomePage;
