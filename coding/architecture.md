# 레이어와 이름

서버 코드는 presentation, application, domain, infrastructure 레이어로 나누고 import는 바깥 레이어에서 안쪽 레이어로만 한다. 레이어를 나누면 도메인 규칙을 프레임워크 없이 테스트할 수 있다. Home Assistant mock을 실기기 어댑터로 바꿀 때는 infrastructure 폴더만 고친다.

| 레이어 | 폴더 | 담는 것 | import할 수 있는 레이어 |
|---|---|---|---|
| presentation | `presentation/` | Nest controller, SSE 게이트웨이, `@Endpoint` 선언 | application, domain |
| application | `application/` | 유스케이스 하나당 클래스 하나. DBOS 워크플로 | domain |
| domain | `domain/` | zod 스키마, 순수 함수, 정책, 에러 kind | (없음) |
| infrastructure | `infrastructure/` | drizzle 저장소, 외부 API 어댑터, Home Assistant 어댑터 | application, domain |

application 레이어는 infrastructure를 포트(zod로 만든 함수 시그니처 타입)로 받는다. Nest 모듈이 포트에 실제 어댑터를 주입한다. [archlint: layer_violation]

## 이름

클래스와 파일 이름은 그 코드가 하는 일을 동사와 목적어로 드러낸다. `Service`, `Manager`, `Helper`, `Util`처럼 하는 일을 감추는 접미어 대신 구체적인 역할 이름을 쓴다. [eslint: `Service`, `Manager`, `Helper`, `Util`, `Utils` 접미어 클래스 차단]

| 바꿀 이름 | 바꾼 이름 |
|---|---|
| `DeviceService` | `DeviceCatalogReader`, `DeviceCommandExecutor` |
| `AuthService` | `PasskeyEnrollment`, `PasskeyLogin`, `SessionIssuer` |
| `PurchaseService` | `PurchaseBoardReader`, `PurchaseStatusChanger` |
| `device.service.ts` | `device-command-executor.ts` |

- application 클래스 하나는 유스케이스 하나를 맡고, 공개 메서드는 `execute` 하나다.
- 읽기 유스케이스는 `...Reader`, 상태를 바꾸는 유스케이스는 `...Changer`, `...Executor`, `...Issuer`처럼 동작 이름으로 끝낸다.
- 저장소는 `...Repository`, 외부 연동은 `...Adapter`로 끝낸다.
- 파일 이름은 클래스 이름의 kebab-case다.
- `build`, `dist`, `out`, `coverage`는 빌드 결과물 폴더에만 쓰는 이름이다. archlint와 여러 도구는 이 이름의 폴더를 빌드 결과물로 보고 건너뛴다. 소스 폴더에 이 이름을 붙이면 그 폴더 안의 import가 분석에서 빠진다.

## 파일 하나에 클래스 하나

클래스가 있는 파일에는 그 클래스 하나와 import만 둔다. 클래스가 쓰는 타입, 상수, 헬퍼 함수는 그 파일 안에서만 쓰는 값이어도 옆 파일로 분리한다. [eslint: `max-classes-per-file`, 클래스 파일의 다른 최상위 선언 차단]

```text
application/
  device-command-executor.ts          # class DeviceCommandExecutor
  device-command-executor.policy.ts   # 정책 함수
  device-command-executor.constants.ts
```
