# 성능

## 3D

- Canvas는 `frameloop="demand"`로 두고 변화가 생길 때 `invalidate()`를 호출한다.
- 같은 재질의 지오메트리는 병합하고, 반복 메시는 `InstancedMesh`로 그린다.
- 텍스처는 KTX2로 압축한다.
- `useFrame` 안처럼 매 프레임 도는 코드는 미리 만든 `Vector3` 등을 재사용한다. 이 구간은 객체 변형을 허용하고, 함수 위에 `// hot-path:` 주석으로 이유를 쓴다. [review]

## 번들

- 라우트 단위로 lazy 로드한다.
- three.js와 R3F는 별도 chunk로 나눈다.

## 서버

- 연관 데이터는 drizzle `with` 관계 쿼리나 조인으로 한 번에 읽는다. [review]
- 목록 API는 페이지 크기 상한을 둔다.
