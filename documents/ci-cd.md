### CI/CD 및 테스트 가이드

MFE(Host/Remote)의 독립 빌드·배포를 전제로 한 파이프라인 설계 지침입니다.

---

### 1) 파이프라인 원칙

- Remote 우선 배포 → Host 후속(or 무배포 전환)로 구성
- 앱 단위 캐시/병렬화: 변경된 패키지만 빌드/테스트
- 계약 보장: 타입/Contract/E2E 테스트 통합

---

### 2) 예시 Job 매트릭스

- Lint: 모든 패키지
- TypeCheck: 모든 패키지
- Unit Test: 변경된 패키지 우선
- Build: 변경된 패키지
- E2E(선택): Host + Staging Remotes 통합 검증

GitHub Actions(개념 요약, 현재 레포 스크립트 기준):

```
jobs:
  setup:
    steps:
      - npm run install:all
  lint:
    steps:
      - npm run lint   # (레포에 스크립트가 정의된 경우)
  typecheck:
    steps:
      - npm run typecheck   # (레포에 스크립트가 정의된 경우)
  build:
    steps:
      - npm run build
  e2e:
    needs: [build]
    steps:
      - start host + remotes → playwright/cypress 테스트
```

---

### 3) 환경 구성/비밀 관리

- 원격 URL(.env.\*)과 배포 토큰을 시크릿으로 관리
- 환경별 매트릭스 전략(prod/stg/dev)

---

### 4) 품질 게이트

- Lint 0 에러, TypeCheck 통과, Unit 최소 커버리지, E2E 핵심 플로우 통과
- Bundle size 모니터링, Lighthouse(선택)

---

### 5) 배포 단계

- Remote: 정적 호스팅(CDN)에 업로드 → `remoteEntry.js` 접근 검사
- Host: 환경변수 업데이트 → 배포(or 무배포 전환)

---

### 6) 장애/롤백 전략

- 원격 단독 롤백 가능(독립 배포의 장점)
- Host는 환경변수 전환으로 이전 원격으로 손쉽게 회귀
