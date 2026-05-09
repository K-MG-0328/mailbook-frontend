# Mailbook Frontend

> 이메일 영수증 / 카드 결제 알림을 자동 매칭한 **PG 중복 없는 가계부**를 보여주는 웹 앱.
>
> Next.js 16 (App Router) · React 19 · TypeScript 5 · Tailwind 4 · Jotai. 4-layer (Hexagonal 변형) 구성.

관련 레포: 백엔드는 [`mailbook-backend`](https://github.com/K-MG-0328/mailbook-backend) 참고.

## 무엇을 보여주나

- 백엔드가 모은 거래 (`/api/v1/transactions`) 를 가계부 형태로 표시
- 월별 / 카테고리별 리포트
- 메일 동기화 트리거 (sync) 및 동기화 상태
- 다중 통화 (KRW / USD) 가맹점에 대해 통화별 포매팅

UX 자체보다는 백엔드의 자동 매칭 결과를 가볍게 확인 / 검증하는 PWA 가 목표.

## 기술 스택

- **Next.js 16** App Router + Turbopack 친화적 구성
- **React 19** · **TypeScript 5 (strict)**
- **Tailwind CSS 4** (PostCSS 통합)
- **Jotai** — atoms 기반 클라이언트 상태 (`features/<name>/application/atoms`)
- **httpClient** — base URL / credentials / 공통 에러 처리 내장 (`infrastructure/http/httpClient.ts`)
- **env validator** — 필수 환경 변수 검증 (`infrastructure/config/env.ts`)
- **Next.js rewrites** — `/api/*` → 백엔드 (`next.config.ts`). Tailscale serve 와 같은 경로 기반 same-origin 라우팅에 친화적
- **ESLint 9** + `eslint-config-next`, `tsc --noEmit`
- **Dockerfile** (node:20-alpine 기반 production build)

## 시작하기

전제: 백엔드 ([`mailbook-backend`](https://github.com/K-MG-0328/mailbook-backend)) 가 띄워져 있고 `/api/v1/health` 가 정상.

```bash
npm install
cp .env.example .env.local       # 백엔드 URL 작성
npm run dev                      # http://localhost:3002
```

기본 포트는 `3002` (`package.json` 의 `dev` 스크립트). 백엔드는 보통 `8002` 로 띄운다.

### 환경 변수

| 키 | 설명 |
| --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | 클라이언트가 직접 부를 백엔드 origin (로컬: `http://localhost:8002`) |
| `NEXT_INTERNAL_BACKEND_URL` | (선택) Server Component / rewrites 가 사용할 내부 백엔드 origin. 미설정 시 `http://localhost:8002` |

Tailscale 운영 (PWA) 시에는 `tailscale serve` 가 단일 HTTPS 호스트에서 `/api/*` → backend, `/*` → frontend 로 분기. 자세한 내용은 `.env.example`.

## 디렉토리 구조

```
app/                Next.js 라우팅 (entry point만)
features/<name>/
  domain/           model, state, intent (순수 타입)
  application/      atoms, selectors, hooks
  infrastructure/   api (외부 통신)
  ui/               components (Dumb Components)
infrastructure/
  config/           env validator
  http/             httpClient (BASE_URL / credentials / 에러 처리)
ui/
  layout/           AppLayout (Jotai Provider 등)
  components/       공통 컴포넌트
public/             정적 자산
```

## 4-layer 규칙 요약

```
UI → Application → Domain
Infrastructure → Domain
```

- **Domain**: 순수 타입/모델만. API / storage / 프레임워크 import 금지
- **Application**: Jotai atoms + hooks 로 상태/UseCase orchestration. 외부 호출은 Infrastructure 경유
- **Infrastructure**: API 호출은 `infrastructure/api` 에서만, 전역 `httpClient` 사용
- **UI**: 비즈니스 로직 / side effect 금지 (Dumb Component). 페이지는 Application Hook 호출만

전체 규칙은 [`CLAUDE.md`](./CLAUDE.md).

## 스크립트

```bash
npm run dev         # 개발 서버 (port 3002)
npm run build       # 프로덕션 빌드
npm run start       # 프로덕션 실행
npm run lint        # ESLint
npm run typecheck   # tsc --noEmit
```

## Path Alias

`@/*` → 프로젝트 루트. 예: `@/features/transaction`, `@/ui/components/Button`, `@/infrastructure/http/httpClient`.

## 라이선스

별도 LICENSE 파일은 없습니다. 추가 예정.
