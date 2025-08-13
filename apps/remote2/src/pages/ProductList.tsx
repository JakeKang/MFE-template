import React, { useState } from 'react';

import { Button, Card } from '@mfe/shared';
import { formatCurrency } from '@mfe/shared';
import type { Product } from '@mfe/shared';

const ProductList: React.FC = () => {
  const [products] = useState<Product[]>([
    {
      id: '1',
      name: '노트북',
      description: '고성능 노트북 컴퓨터',
      price: 1200000,
      category: '전자제품',
      stock: 15,
      createdAt: '2024-01-15',
      updatedAt: '2024-01-15',
    },
    {
      id: '2',
      name: '스마트폰',
      description: '최신 스마트폰',
      price: 800000,
      category: '전자제품',
      stock: 25,
      createdAt: '2024-01-10',
      updatedAt: '2024-01-12',
    },
    {
      id: '3',
      name: '책상',
      description: '편안한 작업용 책상',
      price: 150000,
      category: '가구',
      stock: 8,
      createdAt: '2024-01-05',
      updatedAt: '2024-01-08',
    },
  ]);

  const getStockBadge = (stock: number) => {
    if (stock === 0) {
      return (
        <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">
          품절
        </span>
      );
    } else if (stock < 10) {
      return (
        <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">
          재고부족
        </span>
      );
    } else {
      return (
        <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
          재고있음
        </span>
      );
    }
  };

  return (
    <Card
      title="상품 목록"
      headerActions={
        <div className="flex space-x-2">
          <select className="px-3 py-1 border border-gray-300 rounded-md text-sm">
            <option value="">전체 카테고리</option>
            <option value="전자제품">전자제품</option>
            <option value="가구">가구</option>
            <option value="의류">의류</option>
          </select>
          <input
            type="text"
            placeholder="상품 검색..."
            className="px-3 py-1 border border-gray-300 rounded-md text-sm"
          />
          <Button variant="outline" size="sm">
            검색
          </Button>
        </div>
      }
    >
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                상품
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                카테고리
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                가격
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                재고
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                작업
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-12 w-12">
                      <div className="h-12 w-12 rounded-lg bg-gray-200 flex items-center justify-center">
                        <span className="text-lg font-medium text-gray-600">
                          {product.name.charAt(0)}
                        </span>
                      </div>
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {product.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {product.description}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {product.category}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {formatCurrency(product.price)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-2">
                    {getStockBadge(product.stock)}
                    <span className="text-sm text-gray-500">
                      ({product.stock}개)
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        (window.location.href = `/products/${product.id}`)
                      }
                    >
                      보기
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        (window.location.href = `/products/${product.id}/edit`)
                      }
                    >
                      수정
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default ProductList;
