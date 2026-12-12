# Reactive

## 서버

기기 상태 동기화, 작업 진행률, SSE처럼 시간에 따라 값이 이어지는 데이터는 RxJS `Observable`로 노출한다. 스트림의 각 값은 `Result`로 감싼다(`Observable<Result<T, E>>`).

## 클라이언트

- 서버 상태는 TanStack Query 캐시에 둔다.
- 로컬 상태는 `useSyncExternalStore` 기반 스토어에 둔다.
- 다른 상태에서 계산되는 값은 렌더 중에 계산한다. [review]
- 실시간 갱신은 SSE 이벤트를 `queryClient.setQueryData`로 캐시에 흘려 넣는다.
