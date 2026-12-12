# UI 모션

- 상태가 바뀌는 화면 요소에는 전환 애니메이션을 넣는다.
- 레이아웃 변화는 `motion`의 `layout`, `layoutId`로 morph한다.
- 라우트 전환은 View Transitions API로 한다. TanStack Router에서는 `defaultViewTransition: true`를 켠다.
- 지속시간은 180~320ms, 이징은 스프링을 우선한다.
- 애니메이션은 `transform`과 `opacity`로 만든다. 크기와 위치 변화는 `layout` 애니메이션으로 처리한다.
- `prefers-reduced-motion` 환경에서는 opacity 전환만 남긴다.
