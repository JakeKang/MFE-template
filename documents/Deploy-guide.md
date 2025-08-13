### 배포 가이드(Host/Remote별)

이 문서는 현재 Vite + Module Federation 템플릿의 배포/운영 방법을 정리합니다.

---

### 1) 빌드 산출물

- 각 앱에서 `npm run build` 실행 → `dist/` 생성
- Remote(`remote1`, `remote2`)는 `dist/assets/remoteEntry.js`와 번들이 핵심 산출물
- Host는 HTML/번들을 배포하며, 런타임에 원격 `remoteEntry.js`를 로드

---

### 2) 원격 URL 구성

- Host `apps/shell/vite.config.ts`의 `remotes`를 환경별 URL로 분기
- 권장: 환경변수 사용

예시(.env.production):

```
VITE_REMOTE1_URL=https://cdn.example.com/remote1/remoteEntry.js
VITE_REMOTE2_URL=https://cdn.example.com/remote2/remoteEntry.js
```

`apps/shell/vite.config.ts`(예시):

```ts
const remote1Url =
  process.env.VITE_REMOTE1_URL || 'http://localhost:3001/assets/remoteEntry.js';
const remote2Url =
  process.env.VITE_REMOTE2_URL || 'http://localhost:3002/assets/remoteEntry.js';

federation({
  name: 'shell',
  remotes: { remote1: remote1Url, remote2: remote2Url },
  shared: ['react', 'react-dom', 'react-router-dom'],
});
```

---

### 3) 정적 호스팅 전략

- Remote: 정적 호스팅(CDN/S3+CloudFront/GCS+Cloud CDN/Static Web App) 추천
  - 경로 예: `/remote1/assets/remoteEntry.js`
  - 캐시 정책: 긴 max-age + 해시 파일, `remoteEntry.js`는 캐시 짧게
- Host: 정적 또는 SSR 호스팅. Host가 원격 URL만 올바르게 가리키면 환경간 전환 용이

---

### 4) 배포 순서

1. Remote들 배포(원격이 먼저). 새 `remoteEntry.js`와 번들을 업로드
2. Host 구성의 `remotes`가 새 URL을 가리키도록 환경변수 갱신
3. Host 배포(필요 시). Host 무배포 전환도 가능(원격 URL만 변경되는 경우)
4. 롤백 시: 원격/Host 각각 이전 아티팩트로 원복 가능(독립 롤백)

---

### 5) 검증 체크리스트

- 원격 URL 접근 가능(200 OK) 및 CORS 허용
- React 이중 로드 방지: `shared` 싱글톤/버전 확인
- 페이지 전환/라우팅 경계 오류 없는지 확인
- Sentry/로그 수집 정상 동작
- CDN 캐시 무효화 정책 적용

---

### 6) 운영 팁

- Blue/Green or Canary: 원격 도메인 버전 디렉터리 전환으로 점진적 릴리즈
- 원격 매니페스트(JSON) 도입: Host가 런타임에 원격 목록을 받아 remotes를 동적 구성
- 장애 분리: 개별 원격 장애 시 대체 UI/폴백 제공(Suspense fallback, 에러 바운더리)
