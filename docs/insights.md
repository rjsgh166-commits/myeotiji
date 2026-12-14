# 생활 분석 글 발행

1. `app/(korean)/insights/catalog.ts`의 entries에 고유한 영문 slug, 날짜(YYYY-MM-DD), 주제, 제목, 요약, 표지, 관련 계산기 링크를 추가한다. 같은 날에는 배열 앞의 글을 우선 노출한다. 날짜는 정렬에만 쓰이며 예약 발행 기능은 없다.
2. 일반 글은 sections 배열에 heading과 paragraphs를 넣는다. 조건을 조절하는 글은 models.ts에 모델을 추가하고 model 키를 지정한다. 두 형식은 함께 쓸 수 있다. 기존 2027 글은 별도 고정 경로를 유지한다.
3. links 항목은 첫 슬래시를 제외한 계산기 경로와 표시 문구로 구성한다. 링크는 입력값을 전달하지 않는다.
4. 빌드하면 글 목록, 주제 필터, 다음 글, 사이트맵이 갱신된다. 실제 발행 전 npm run build, npm run test:seo, npm run test:mobile로 확인한다.
