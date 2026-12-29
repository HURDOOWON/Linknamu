# 링크나무

내 모든 링크를 한 페이지에 모아 두고, 하나의 URL로 공유하는 서비스

## 시작하기

```bash
npm install
cp .env.example .env.local   # MONGODB_URI 입력
npm run dev
```

http://localhost:3000 에서 확인합니다. `MONGODB_URI`가 없어도 페이지와 링크는 동작하며, 클릭 수만 기록되지 않습니다.

## 구조

- `src/data/profile.ts`: 이름, 소개, 사진, 링크 목록
- `src/components/`: 화면 컴포넌트
- `src/app/go/[id]/route.ts`: 클릭을 기록하고 실제 링크로 이동
- `src/lib/`: MongoDB 연결, 클릭 수 저장(`clicks` 컬렉션)
