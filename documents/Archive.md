### 마이크로프론트엔드 빠른 학습 노트(Archive)

목표: 마이크로프론트엔드(MFE)를 빠르고 깔끔하게 이해하고 실무에 적용할 핵심만 정리합니다.

---

### 핵심 개념 한 장 요약

- **정의**: 여러 독립 앱을 조합해 하나의 큰 프론트엔드를 구성하는 아키텍처
- **Module Federation**: 런타임에 다른 앱의 번들 모듈을 동적으로 로드하는 표준 메커니즘
- **Host/Remote**: Host가 소비자, Remote가 제공자. Remote는 `remoteEntry.js`로 공개
- **Shared**: 공용 라이브러리(예: `react`)를 싱글톤으로 공유해 중복/충돌 방지

### 왜 쓰나?

- 팀/도메인 단위의 독립 개발·배포, 릴리즈 속도 증대, 점진적 리아키텍처링에 최적

### 언제 쓰나?

- 대규모 조직, 다양한 도메인, 독립 릴리즈 필요, 모놀리식 FE 병목이 심할 때

### 장단점

- 장점: 독립 배포, 팀 소유권, 기술 자율성, 점진적 마이그레이션
- 단점: 운영 복잡도, 공유 버전 충돌, 관찰/모니터링 필요, 초기 아키텍처 설계 비용

---

### 현재 템플릿 한눈에

- Vite + `@originjs/vite-plugin-federation`
- Host: `apps/shell`, Remotes: `apps/remote1`, `apps/remote2`
- Shared 패키지: `packages/shared`(컴포넌트/타입/유틸)

개발 실행:

```bash
npm run dev
```

---

### 실무 팁(체크리스트)

- Remote URL을 환경별로 분리(.env, 매니페스트)
- `shared`는 싱글톤 + 버전 정렬 고정화
- Public API(노출 컴포넌트/함수)는 타입/테스트로 계약 관리
- 관찰 가능성: 로깅/메트릭/에러 추적 통합
- 캐시 전략: CDN, immutable 파일, 캐시 무효화 계획
- 보안: CSP, 도메인 화이트리스트, 서브리소스 무결성(SRI) 고려

---

### 더 살펴볼 대안

- Webpack 5 MF(표준), Rspack(성능), Import Maps+ESM(번들리스), Web Components(프레임워크 무관), SSR/Server-composition(SEO), single-spa, iFrame(격리)
