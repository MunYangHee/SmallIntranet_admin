# SuperWallet

안전하고 편리한 디지털 지갑 서비스 웹 애플리케이션입니다.

## 🛠️ 기술 스택

- **React** + **TypeScript**
- **Next.js** (Pages Router 기반)
- **Ant Design** (UI 컴포넌트 라이브러리)
- **Tailwind CSS** (유틸리티 스타일링)
- **Lucide React** (아이콘)

## 📁 폴더 구조

```
SuperWallet/
├── components/
│   ├── layout/          # 전체 레이아웃 구성 요소 (Header, Layout 등)
│   ├── shared/          # 공통 재사용 가능한 UI 컴포넌트 (Button, Card 등)
│   └── pages/           # 각 화면별 전용 컴포넌트들
│       └── mypage/      # 마이페이지 관련 컴포넌트들
├── pages/               # Next.js 페이지 라우팅
│   ├── mypage/         # 마이페이지
│   ├── _app.tsx        # 앱 전역 설정
│   ├── _document.tsx   # HTML 문서 구조
│   └── index.tsx       # 홈페이지
├── styles/             # 글로벌 스타일
├── assets/             # 정적 자산
│   ├── fonts/         # 커스텀 폰트
│   └── images/        # 이미지 파일
└── ...설정 파일들
```

## 🚀 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 애플리케이션을 확인하세요.

### 3. 빌드

```bash
npm run build
npm start
```

## 📋 구현된 기능

### ✅ 완료된 기능

- **기본 프로젝트 설정**
  - Next.js + TypeScript 환경 구성
  - Tailwind CSS + Ant Design 설정
  - ESLint 설정

- **레이아웃 시스템**
  - 반응형 Header 컴포넌트 (모바일 메뉴 포함)
  - 전체 레이아웃 구조

- **공통 컴포넌트**
  - 커스터마이징 가능한 Button 컴포넌트
  - 유연한 Card 컴포넌트

- **마이페이지**
  - 사용자 정보 카드 (UserInfoCard)
  - 최근 활동 리스트 (RecentActivityList)
  - 실제 데이터와 연동 가능한 구조

- **홈페이지**
  - 서비스 소개 섹션
  - 주요 기능 카드
  - 통계 정보 표시

## 🎯 구현 규칙

1. **페이지 구조**: `/pages/화면명/index.tsx`만 생성
2. **컴포넌트 분리**: 로직과 화면은 `/components/pages/화면명/` 폴더에서 진행
3. **스타일링**: Tailwind CSS 우선 사용, Ant Design은 필요시에만
4. **아이콘**: `lucide-react` 라이브러리 사용
5. **컴포넌트**: 함수형 컴포넌트만 사용
6. **재사용**: 공통 컴포넌트는 `/components/shared/`에 배치

## 🔧 커스터마이징

### 색상 테마 변경

`tailwind.config.js`에서 primary 색상을 수정할 수 있습니다:

```javascript
colors: {
  primary: {
    50: '#f0f9ff',
    // ... 다른 색상들
    600: '#0284c7', // 메인 색상
    // ...
  },
}
```

### Ant Design 테마

`pages/_app.tsx`에서 Ant Design 테마를 커스터마이징할 수 있습니다:

```typescript
<ConfigProvider
  theme={{
    token: {
      colorPrimary: '#0ea5e9', // 메인 색상 변경
      borderRadius: 8,         // border radius 변경
    },
  }}
>
```

## 📝 다음 단계

추가로 구현할 수 있는 기능들:

- 로그인/회원가입 페이지
- 거래내역 페이지
- 송금하기 페이지
- 카드관리 페이지
- 알림 시스템
- 다크모드 지원

## 🤝 기여하기

1. 이 레포지토리를 Fork 하세요
2. 새로운 기능 브랜치를 생성하세요 (`git checkout -b feature/새기능`)
3. 변경사항을 커밋하세요 (`git commit -am '새 기능 추가'`)
4. 브랜치에 Push 하세요 (`git push origin feature/새기능`)
5. Pull Request를 생성하세요 