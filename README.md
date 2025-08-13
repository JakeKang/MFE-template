# 마이크로프론트엔드 템플릿

이 프로젝트는 Module Federation을 사용한 마이크로프론트엔드 아키텍처의 기본 템플릿입니다.

## 프로젝트 구조

```
mfe-template/
├── apps/
│   ├── shell/          # 메인 컨테이너 애플리케이션
│   ├── remote1/        # 첫 번째 마이크로 앱 (예: 사용자 관리)
│   └── remote2/        # 두 번째 마이크로 앱 (예: 상품 관리)
├── packages/
│   └── shared/         # 공통 컴포넌트 및 유틸리티
└── package.json
```

## 기술 스택

- **React 18** - UI 라이브러리
- **Vite** - 빌드 도구
- **Module Federation** - 마이크로프론트엔드 통합
- **TypeScript** - 타입 안전성
- **Tailwind CSS** - 스타일링

## 시작하기

### 1. 의존성 설치

```bash
npm run install:all
```

### 2. 개발 서버 실행

```bash
npm run dev
```

이 명령어는 다음 포트에서 모든 애플리케이션을 실행합니다:

- Shell: http://localhost:3000
- Remote1: http://localhost:3001
- Remote2: http://localhost:3002

### 3. 개별 애플리케이션 실행

```bash
# Shell만 실행
npm run dev:shell

# Remote1만 실행
npm run dev:remote1

# Remote2만 실행
npm run dev:remote2
```

## 빌드

```bash
# 모든 애플리케이션 빌드
npm run build

# 개별 빌드
npm run build:shell
npm run build:remote1
npm run build:remote2
```

## 주요 기능

- 🚀 **Module Federation** - 독립적인 배포와 런타임 통합
- 🎨 **공통 디자인 시스템** - 일관된 UI/UX
- 📱 **반응형 디자인** - 모든 디바이스 지원
- 🔧 **TypeScript** - 타입 안전성 보장
- ⚡ **Vite** - 빠른 개발 환경

## 예제 페이지

- **홈페이지** - 메인 대시보드
- **사용자 관리** - 사용자 목록 및 상세 정보
- **상품 관리** - 상품 카탈로그 및 관리

## 라우팅

각 마이크로 앱은 독립적인 라우팅을 가지며, Shell 애플리케이션에서 통합 관리됩니다.

## 스타일링

Tailwind CSS를 사용하여 일관된 디자인 시스템을 구현했습니다.

## 참고 문서

- 아키텍처 개요: `documents/Architecture.md`
- 빠른 학습 노트(Archive): `documents/Archive.md`
- 배포 가이드: `documents/Deploy-guide.md`
- 신규 마이크로프론트 추가 가이드: `documents/Add-guide.md`
- CI/CD 및 테스트: `documents/ci-cd.md`
- 대안과 전환 가이드: `documents/Alternatives-and-Migration.md`
