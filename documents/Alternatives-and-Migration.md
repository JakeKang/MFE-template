### 다른 마이크로프론트엔드 방식과 전환 가이드

이 문서는 현재 템플릿(Vite + Module Federation 플러그인) 기반에서 다른 MFE 방식으로 전환하는 구체적 가이드를 제공합니다. 각 방식의 개념, 장단점, 적용/전환 단계, 최소 예시 설정을 포함합니다.

---

### 목차

- Webpack 5 Module Federation로 전환
- Rspack로 전환(고성능 Webpack 호환)
- Import Maps + ESM(번들리스) 구성
- single-spa 기반 런타임 결합
- Web Components 기반 캡슐화
- SSR/Server-side composition(Next.js/Edge)로 호스트 전환
- iFrame(격리 우선) 통합

---

### Webpack 5 Module Federation로 전환

가장 널리 쓰이는 표준 MF. 풍부한 문서/사례/도구가 장점.

- 장점: 세밀한 공유 정책, 생태계 성숙, 팀 적용사례 많음
- 단점: 설정량이 많고 빌드 속도가 느릴 수 있음

전환 단계(요약):

1. 각 앱에 `webpack.config.js` 추가, `ModuleFederationPlugin` 구성
2. 스크립트 전환: `vite` → `webpack serve/build`
3. 환경변수로 remote URL 관리
4. 원격 모듈 타입 선언(Host에 `remote-modules.d.ts` 유지)

Host 예시:

```js
// apps/shell/webpack.config.js
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;

module.exports = {
  entry: path.resolve(__dirname, 'src/main.tsx'),
  mode: 'development',
  devServer: { port: 3000, historyApiFallback: true, hot: true },
  output: { publicPath: 'auto', clean: true },
  resolve: { extensions: ['.tsx', '.ts', '.js'] },
  module: {
    rules: [{ test: /\.tsx?$/, loader: 'ts-loader', exclude: /node_modules/ }],
  },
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
    new HtmlWebpackPlugin({ template: path.resolve(__dirname, 'index.html') }),
  ],
};
```

Remote 예시:

```js
// apps/remote1/webpack.config.js
new ModuleFederationPlugin({
  name: 'remote1',
  filename: 'remoteEntry.js',
  exposes: { './UserApp': './src/UserApp.tsx' },
  shared: {
    react: { singleton: true, requiredVersion: false },
    'react-dom': { singleton: true, requiredVersion: false },
    'react-router-dom': { singleton: true, requiredVersion: false },
  },
});
```

주의사항:

- Shared 싱글톤 충돌 방지(버전 핀)
- DevServer 포트/History fallback 설정
- 배포 시 `publicPath: 'auto'` 유지, CDN 캐시 정책

---

### Rspack로 전환(고성능 Webpack 호환)

Webpack과 호환되는 고성능 번들러. 대규모 레포에서 빌드/핫리로드 체감이 큼.

- 장점: 빠른 컴파일, Webpack 생태계와 높은 호환성
- 단점: 일부 로더/플러그인 호환성 확인 필요

전환 단계:

1. `@rspack/core`, `@rspack/cli`, `html-rspack-plugin` 설치
2. `rspack.config.js` 작성, `ModuleFederationPlugin`은 Rspack의 컨테이너 사용
3. 스크립트: `rspack build`, `rspack serve`

예시 설정:

```js
// apps/shell/rspack.config.js
const path = require('path');
const HtmlRspackPlugin = require('html-rspack-plugin');
const { ModuleFederationPlugin } = require('@rspack/core').container;

module.exports = {
  entry: path.resolve(__dirname, 'src/main.tsx'),
  devServer: { port: 3000, historyApiFallback: true },
  builtins: { react: { runtime: 'automatic' } },
  output: { publicPath: 'auto', clean: true },
  resolve: { extensions: ['.tsx', '.ts', '.js'] },
  module: { rules: [{ test: /\.tsx?$/, loader: 'builtin:swc-loader' }] },
  plugins: [
    new ModuleFederationPlugin({
      name: 'shell',
      remotes: {
        remote1: 'remote1@http://localhost:3001/remoteEntry.js',
        remote2: 'remote2@http://localhost:3002/remoteEntry.js',
      },
      shared: {
        react: { singleton: true },
        'react-dom': { singleton: true },
        'react-router-dom': { singleton: true },
      },
    }),
    new HtmlRspackPlugin({ template: path.resolve(__dirname, 'index.html') }),
  ],
};
```

---

### Import Maps + ESM(번들리스)

브라우저의 import map으로 런타임 모듈 해석. 번들 없이 ESM을 직결할 수 있으나 버전/호환 전략을 명확화해야 합니다.

- 장점: 번들 단계 축소, 단순한 배포 모델
- 단점: 브라우저 호환성, 캐시/버전 전략이 어려울 수 있음

전환 단계:

1. Remote들을 ESM 산출물로 배포(Vite 라이브러리 모드)
2. Host의 `index.html`에 import map 추가
3. Host 코드에서 동적 import 사용

Remote 빌드(Vite 라이브러리 모드):

```ts
// apps/remote1/vite.config.ts
export default defineConfig({
  build: {
    lib: {
      entry: 'src/UserApp.tsx',
      formats: ['es'],
      fileName: () => 'user-app.js',
    },
    rollupOptions: { external: ['react', 'react-dom', 'react-router-dom'] },
  },
});
```

Host import map:

```html
<!-- apps/shell/index.html -->
<script type="importmap">
  {
    "imports": {
      "react": "https://cdn.skypack.dev/react",
      "react-dom": "https://cdn.skypack.dev/react-dom",
      "remote1/UserApp": "https://cdn.example.com/remote1/user-app.js"
    }
  }
</script>
```

Host 코드:

```ts
const UserApp = React.lazy(() => import('remote1/UserApp'));
```

---

### single-spa 기반 런타임 결합

여러 프레임워크/앱을 런타임에서 오케스트레이션하는 메타 프레임워크.

- 장점: 프레임워크 혼재 가능, 점진적 통합 용이
- 단점: 설정 복잡도, 학습곡선

전환 단계:

1. 루트 앱에 single-spa root-config 추가, `registerApplication`으로 각 Remote 등록
2. 각 Remote는 single-spa 라이프사이클(`bootstrap/mount/unmount`) 구현(single-spa-react 권장)
3. SystemJS 또는 import map으로 각 앱 번들 로딩

Root 예시:

```ts
// apps/shell/src/root-config.ts
import { registerApplication, start } from 'single-spa';

registerApplication({
  name: 'remote1',
  app: () => System.import('remote1/app'),
  activeWhen: (location) => location.pathname.startsWith('/users'),
});

registerApplication({
  name: 'remote2',
  app: () => System.import('remote2/app'),
  activeWhen: (location) => location.pathname.startsWith('/products'),
});

start();
```

Remote(React) 예시:

```ts
// apps/remote1/src/single-spa.tsx
import React from 'react';

import ReactDOM from 'react-dom/client';
import singleSpaReact from 'single-spa-react';

import UserApp from './UserApp';

const lifecycles = singleSpaReact({
  React,
  ReactDOM,
  rootComponent: UserApp,
});

export const { bootstrap, mount, unmount } = lifecycles;
```

---

### Web Components 기반 캡슐화

프레임워크 무관 커스텀 엘리먼트로 앱/위젯을 캡슐화.

- 장점: 강한 캡슐화, 스타일 격리(Shadow DOM)
- 단점: 상태/라우팅 공유 난이도, 접근성/SEO 고려 필요

적용 단계:

1. 각 Remote를 커스텀 엘리먼트로 래핑(예: `define('user-app', ...)`)
2. Host에서는 `<user-app></user-app>`처럼 사용
3. 이벤트/프롭스는 CustomEvent/속성으로 교환

예시:

```ts
class UserAppElement extends HTMLElement {
  connectedCallback() {
    const root = this.attachShadow({ mode: 'open' });
    // React 앱 마운트
  }
}
customElements.define('user-app', UserAppElement);
```

---

### SSR/Server-side composition(Next.js/Edge)

Host를 SSR 프레임워크(Next.js 등)로 전환해 초기 렌더/SEO/TTFB를 개선.

- 장점: SEO/초기 성능, 서버 데이터 연동 용이
- 단점: 클라이언트 MF 와 SSR의 동기화 이슈, 설정 난이도

전환 경로(Next.js 예시):

1. `apps/shell-next` 생성, Next.js 설정
2. `next.config.js`에서 Webpack MF 구성(또는 `@module-federation/nextjs-mf` 사용)
3. Pages/Routes에서 원격 모듈을 `dynamic` + `ssr: false`로 로드(초기엔 CSR로 시작하는 것을 권장)

예시 설정:

```js
// apps/shell-next/next.config.js
const NextFederationPlugin = require('@module-federation/nextjs-mf');

module.exports = {
  webpack(config, { isServer }) {
    config.plugins.push(
      new NextFederationPlugin({
        name: 'shellNext',
        remotes: {
          remote1: 'remote1@https://cdn.example.com/remote1/remoteEntry.js',
        },
        shared: {
          react: { singleton: true },
          'react-dom': { singleton: true },
        },
        filename: 'static/chunks/remoteEntry.js',
      }),
    );
    return config;
  },
};
```

페이지 사용 예:

```ts
// pages/users.tsx
import dynamic from 'next/dynamic';
const UserApp = dynamic(() => import('remote1/UserApp'), { ssr: false });
export default function UsersPage() {
  return <UserApp />;
}
```

---

### iFrame(격리 우선)

보안/격리가 최우선인 환경에서 사용. 통신은 `postMessage`/Channel API 사용.

- 장점: 완전 격리, 기술/스타일 충돌 없음
- 단점: UX/포커스/SEO/라우팅 통합이 어려움

적용 팁:

- 공통 메시지 프로토콜 정의(JSON 스키마)
- 로딩/에러 폴백 UI 준비, 사이즈 자동 조절 스크립트

---

### 마이그레이션 의사결정 가이드(요약)

- 빌드 성능이 병목: Rspack
- SSR/SEO가 필수: Next.js Host + (초기 CSR로 원격 통합) → 점진적 SSR
- 다양한 프레임워크 혼재: single-spa 또는 Web Components
- 보안/격리 최우선: iFrame
- 표준/사례 중시: Webpack 5 MF

필요 시 본 문서의 예시를 기반으로 스캐폴딩/설정 edits를 즉시 적용할 수 있습니다.
