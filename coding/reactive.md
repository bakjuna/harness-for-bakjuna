# Reactive

## 서버

이벤트와 상태 스트림은 RxJS `Observable`로 노출한다. 기기 상태 동기화, 작업 진행률, SSE가 여기에 해당한다. 스트림에 흐르는 값은 `Result`로 감싼다(`Observable<Result<T, E>>`).

## 클라이언트

- 서버 상태는 TanStack Query에 둔다.
- 로컬 상태는 `useSyncExternalStore` 기반 스토어에 둔다.
- 다른 상태에서 나오는 값은 렌더 중에 계산한다. [review]
- 실시간 갱신은 SSE 이벤트를 `queryClient.setQueryData`로 캐시에 흘려 넣는다.
