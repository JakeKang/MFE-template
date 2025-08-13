import React from 'react';

import { useParams } from 'react-router-dom';

import { Button, Card } from '@mfe/shared';
import { formatCurrency, formatDate } from '@mfe/shared';
import type { Product } from '@mfe/shared';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  // 실제로는 API에서 데이터를 가져와야 합니다
  const product: Product = {
    id: id || '1',
    name: '노트북',
    description:
      '고성능 노트북 컴퓨터입니다. 최신 프로세서와 대용량 메모리를 탑재하여 빠른 작업 환경을 제공합니다.',
    price: 1200000,
    category: '전자제품',
    stock: 15,
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
  };

  const getStockStatus = (stock: number) => {
    if (stock === 0) {
      return { text: '품절', color: 'text-red-600', bgColor: 'bg-red-100' };
    } else if (stock < 10) {
      return {
        text: '재고부족',
        color: 'text-yellow-600',
        bgColor: 'bg-yellow-100',
      };
    } else {
      return {
        text: '재고있음',
        color: 'text-green-600',
        bgColor: 'bg-green-100',
      };
    }
  };

  const stockStatus = getStockStatus(product.stock);

  return (
    <div className="space-y-6">
      <Card
        title="상품 정보"
        headerActions={
          <div className="flex space-x-2">
            <Button
              variant="outline"
              onClick={() => (window.location.href = `/products/${id}/edit`)}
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
            <div className="h-32 w-32 rounded-lg bg-gray-200 flex items-center justify-center">
              <span className="text-4xl font-medium text-gray-600">
                {product.name.charAt(0)}
              </span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {product.name}
              </h2>
              <p className="text-gray-600">{product.category}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                가격
              </label>
              <p className="mt-1 text-2xl font-bold text-gray-900">
                {formatCurrency(product.price)}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                재고 상태
              </label>
              <div className="mt-1 flex items-center space-x-2">
                <span
                  className={`px-3 py-1 text-sm font-medium rounded-full ${stockStatus.bgColor} ${stockStatus.color}`}
                >
                  {stockStatus.text}
                </span>
                <span className="text-sm text-gray-500">
                  ({product.stock}개)
                </span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                등록일
              </label>
              <p className="mt-1 text-sm text-gray-900">
                {formatDate(product.createdAt)}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                최종 수정일
              </label>
              <p className="mt-1 text-sm text-gray-900">
                {formatDate(product.updatedAt)}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            상품 설명
          </label>
          <p className="text-gray-900 leading-relaxed">{product.description}</p>
        </div>
      </Card>

      <Card title="재고 관리">
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">현재 재고</p>
              <p className="text-sm text-gray-500">{product.stock}개</p>
            </div>
            <Button variant="outline" size="sm">
              재고 조정
            </Button>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">안전 재고</p>
              <p className="text-sm text-gray-500">10개</p>
            </div>
            <Button variant="outline" size="sm">
              설정 변경
            </Button>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">입고 예정</p>
              <p className="text-sm text-gray-500">5개 (2024-01-20)</p>
            </div>
            <Button variant="outline" size="sm">
              입고 관리
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ProductDetail;
