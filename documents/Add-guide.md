### 새로운 마이크로프론트 추가 가이드

이 문서는 새로운 Remote를 추가하고 Host에 연결하는 방법과 의존성 전략을 설명합니다.

---

### 1) 새 Remote 패키지 생성

경로: `apps/remote3`

1. 디렉터리 생성 및 기본 스캐폴딩(기존 `remote1` 복제 권장)
2. `package.json`의 `name`, `scripts`, 포트(`vite --port 3003`) 수정
3. `src/RemoteApp.tsx`(예시)와 라우팅/페이지 추가

---

### 2) Federation 설정(Remote)

`apps/remote3/vite.config.ts`(예시):

```ts
federation({
  name: 'remote3',
  filename: 'remoteEntry.js',
  exposes: {
    './RemoteApp': './src/RemoteApp.tsx',
  },
  shared: ['react', 'react-dom', 'react-router-dom'],
});
```

---

### 3) Host에 연결

`apps/shell/vite.config.ts`에서 `remotes`에 추가:

```ts
federation({
  name: 'shell',
  remotes: {
    remote1: 'http://localhost:3001/assets/remoteEntry.js',
    remote2: 'http://localhost:3002/assets/remoteEntry.js',
    remote3: 'http://localhost:3003/assets/remoteEntry.js',
  },
  shared: ['react', 'react-dom', 'react-router-dom'],
});
```

Host 코드에서 동적 import:

```tsx
const RemoteApp = React.lazy(() => import('remote3/RemoteApp'));
```

---

### 4) 의존성 전략

- **전역 공용 라이브러리**: `react`, `react-dom`, `react-router-dom` 등은 모든 앱에서 버전 일치(싱글톤)
- **도메인별 전용 라이브러리**: 각 Remote에만 설치(예: 차트, 에디터). Host에는 불필요
- **Shared 패키지 활용**: UI/유틸/타입을 `packages/shared`로 배치, 단일 소스 유지
- **버전 잠금**: breaking change 방지를 위해 공용 의존성 버전 핀(Pin)

---

### 5) 타입/계약 관리

- Remote가 노출하는 API의 타입을 `packages/shared`에 선언/배포
- Contract/E2E 테스트로 호환성 보장

---

### 6) 라우팅/마운트 지침

- 각 Remote는 자체 라우팅을 가지되 Host와 경계를 명확히(예: `/users/*`, `/products/*`, `/remote3/*`)
- Host에서 서스펜스 폴백/에러 바운더리 지정

---

### 7) 체크리스트

- `remoteEntry.js` 경로/포트 확인(로컬 3003)
- Shared 싱글톤 충돌 확인
- 타입/계약 빌드 및 배포
- 로컬/스테이징/프로덕션 원격 URL 분리
