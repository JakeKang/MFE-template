### 마이크로프론트엔드(Module Federation) 아키텍처 개요

이 문서는 현재 템플릿이 사용하는 마이크로프론트엔드(MFE) 구조와 구현 방식, 대안 아키텍처 및 마이그레이션 경로를 설명합니다.

---

### TL;DR

- **현재 구조**: Vite + `@originjs/vite-plugin-federation` 기반 Module Federation. `apps/shell`(Host), `apps/remote1`, `apps/remote2`, 공유 패키지 `packages/shared`.
- **핵심**: Host가 원격(`remoteEntry.js`)의 모듈을 런타임에 로드. `react`, `react-dom` 등은 싱글톤으로 공유.
- **대안/트렌드**: Webpack 5 MF(+ pnpm, Turborepo), Rspack, Import Maps + ESM, Web Components, SSR/Server-composition(Next.js 등).
- **마이그레이션**: (A) 현 구조 고도화, (B) Webpack MF 전환, (C) Rspack 전환, (D) Next.js Host.

---

### 1) 템플릿 구조

- **Monorepo**: 루트 `package.json`의 workspaces로 `apps/*`, `packages/*` 관리
- **앱 구성**:
  - `apps/shell`: Host. 원격 모듈을 런타임 로딩하여 통합 렌더링
  - `apps/remote1`: 사용자 도메인(Remote). `UserApp` 노출
  - `apps/remote2`: 상품 도메인(Remote). `ProductApp` 노출
- **공유 패키지**: `packages/shared`에 공용 컴포넌트/유틸/타입 보관

디렉터리 스냅샷(요약):

```
apps/
  shell/ (Host)
  remote1/ (Remote)
  remote2/ (Remote)
packages/
  shared/ (공유 컴포넌트/유틸/타입)
```

---

### 2) Module Federation 동작

- **Remote expose**: Remote가 모듈을 expose → 번들 시 `remoteEntry.js` 생성
- **Host consume**: Host가 원격의 `remoteEntry.js`를 통해 노출 모듈을 동적 import
- **Shared singletons**: 공용 의존성은 싱글톤 공유로 중복/충돌 방지
- **장점**: 독립 배포/릴리즈, 팀 단위 소유권, 점진적 마이그레이션

---

### 3) 현재 구현 요약

`apps/shell/vite.config.ts` 요약:

```ts
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'shell',
      remotes: {
        remote1: 'http://localhost:3001/assets/remoteEntry.js',
        remote2: 'http://localhost:3002/assets/remoteEntry.js',
      },
      shared: ['react', 'react-dom', 'react-router-dom'],
    }),
  ],
});
```

`apps/remote1/vite.config.ts` 요약:

```ts
federation({
  name: 'remote1',
  filename: 'remoteEntry.js',
  exposes: {
    './UserApp': './src/UserApp.tsx',
  },
  shared: ['react', 'react-dom', 'react-router-dom'],
});
```

`apps/remote2/vite.config.ts` 요약:

```ts
federation({
  name: 'remote2',
  filename: 'remoteEntry.js',
  exposes: {
    './ProductApp': './src/ProductApp.tsx',
  },
  shared: ['react', 'react-dom', 'react-router-dom'],
});
```

---

### 4) 개발/빌드/배포 개요

- dev: `3000/3001/3002`에서 Host/Remotes 기동, Host가 원격 모듈을 로드
- build: 각 앱 독립 빌드. Remote는 정적 자산과 `remoteEntry.js`를 배포
- deploy: Host는 환경별 원격 URL을 가리키도록 설정

---

### 5) 대안 아키텍처

- Webpack 5 MF, Rspack, Import Maps+ESM, Web Components, single-spa, SSR/ESI/Edge, iFrame(특수 케이스)

---

### 6) 적용/고도화 옵션

- A: 현 Vite + Federation 고도화(동적 remote URL, singleton 엄격화, 타입/계약 고도화, 배포 전략)
- B: Webpack 5 MF 전환(ModuleFederationPlugin)
- C: Rspack 전환(빌드 가속)
- D: Next.js Host(SSR/Edge)

---

### 7) Webpack 5 전환 요약(예시)

Host `apps/shell/webpack.config.js`:

```js
const { ModuleFederationPlugin } = require('webpack').container;

plugins: [
  new ModuleFederationPlugin({
    name: 'shell',
    remotes: {
      remote1: 'remote1@http://localhost:3001/remoteEntry.js',
      remote2: 'remote2@http://localhost:3002/remoteEntry.js',
    },
    shared: {
      react: { singleton: true, requiredVersion: false },
      'react-dom': { singleton: true, requiredVersion: false },
      'react-router-dom': { singleton: true, requiredVersion: false },
    },
  }),
];
```

Remote1 요약:

```js
new ModuleFederationPlugin({
  name: 'remote1',
  filename: 'remoteEntry.js',
  exposes: {
    './UserApp': './src/UserApp.tsx',
  },
  shared: {
    react: { singleton: true, requiredVersion: false },
    'react-dom': { singleton: true, requiredVersion: false },
    'react-router-dom': { singleton: true, requiredVersion: false },
  },
});
```

Remote2도 동일 패턴으로 `./ProductApp` 노출

---

### 8) 베스트 프랙티스(요약)

- pnpm + Turborepo 캐시/병렬화, 공유 디자인 시스템 버저닝, 계약 테스트, 관찰 가능성, 캐싱/성능 최적화, 보안 경계/CSP
