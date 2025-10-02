# Observer Pattern

## Mô tả

Observer Pattern là một behavioral design pattern định nghĩa một phụ thuộc một-nhiều giữa các đối tượng sao cho khi một đối tượng thay đổi trạng thái, tất cả các đối tượng phụ thuộc của nó được thông báo và cập nhật tự động.

## Vấn đề giải quyết

- Tạo sự phụ thuộc động giữa các đối tượng
- Thông báo cho nhiều đối tượng khi có thay đổi trạng thái
- Tách rời Subject khỏi Observer
- Hỗ trợ broadcast communication
- Tránh tight coupling giữa các components

## Cấu trúc

```
Subject (Interface)
├── attach(observer): void
├── detach(observer): void
└── notify(): void

ConcreteSubject
├── observers: Observer[]
├── state: any
├── getState(): any
├── setState(state): void
└── notify(): void (calls observer.update())

Observer (Interface)
└── update(subject): void

ConcreteObserver
├── subject: Subject
└── update(subject): void
```

## Thành phần chính

- **Subject**: Interface định nghĩa methods để quản lý observers
- **ConcreteSubject**: Implement Subject, lưu trữ state và notify observers
- **Observer**: Interface định nghĩa update method
- **ConcreteObserver**: Implement Observer, phản ứng với thay đổi của subject

## Ưu điểm

✅ **Open/Closed Principle**: Có thể thêm observer mới mà không thay đổi subject

✅ **Loose Coupling**: Subject và Observer độc lập với nhau

✅ **Dynamic Relationships**: Có thể thiết lập quan hệ động tại runtime

✅ **Broadcast Communication**: Một subject có thể notify nhiều observers

✅ **Separation of Concerns**: Business logic tách biệt với presentation logic

## Nhược điểm

❌ Observers được thông báo theo thứ tự ngẫu nhiên

❌ Memory leaks nếu không detach observers đúng cách

❌ Performance issues với quá nhiều observers

❌ Debugging khó khăn khi có nhiều observers

## Khi nào sử dụng

- Khi thay đổi một đối tượng cần cập nhật nhiều đối tượng khác
- Khi một đối tượng cần thông báo cho các đối tượng khác mà không biết chúng là gì
- Khi muốn có thể thêm/bỏ observers động
- Khi cần implement event handling system
- Khi muốn tách rời business logic khỏi presentation layer

## Ví dụ thực tế

1. **GUI Applications**: Model-View architectures
2. **Event Systems**: DOM events, custom events
3. **Real-time Data**: Stock prices, weather updates
4. **Messaging Systems**: Pub/Sub patterns
5. **Game Development**: Score updates, player actions
6. **Social Media**: Notifications, activity feeds
7. **IoT Systems**: Sensor data broadcasting

## Push vs Pull Model

### Push Model
Subject đẩy dữ liệu cụ thể cho observers
```typescript
observer.update(data);
```

### Pull Model
Observer kéo dữ liệu từ subject khi cần
```typescript
observer.update(); // Observer calls subject.getData()
```

## Chạy code

```bash
# Compile TypeScript
tsc observer.ts

# Run compiled JavaScript
node observer.js

# Or run directly with ts-node
npx ts-node observer.ts
```

## Kết quả mong đợi

```
=== Observer Pattern Demo ===

Attached an observer.
Attached an observer.
Attached an observer.

Weather Station: Setting new measurements...
Notifying observers...
Current conditions: 25°C and 65% humidity
Statistics: Avg/Max/Min temperature = 25.0°C/25°C/25°C
Forecast: Improving weather on the way!

Weather Station: Setting new measurements...
Notifying observers...
Current conditions: 27°C and 70% humidity
Statistics: Avg/Max/Min temperature = 26.0°C/27°C/25°C
Forecast: More of the same

=== Event System Example ===

Observer subscribed to USER_LOGIN event
Observer subscribed to ORDER_PLACED event
Observer subscribed to PAYMENT_PROCESSED event

Notifying observers of USER_LOGIN event...
[LOG] 2024-01-01T12:00:00.000Z: USER_LOGIN - {"userId":"user123","timestamp":"2024-01-01T12:00:00.000Z"}
[EMAIL] Welcome back! Login detected for user user123
[ANALYTICS] Tracked USER_LOGIN. Total count: 1
[SECURITY] Login monitored for user user123
```

## Các biến thể

### Event Manager Pattern
Centralized event management system
```typescript
eventManager.subscribe('eventType', observer);
eventManager.notify('eventType', data);
```

### Weak Observer Pattern
Sử dụng WeakMap để tránh memory leaks
```typescript
private observers = new WeakMap<Observer, boolean>();
```

### Filtered Observer Pattern
Observer chỉ nhận notification cho events cụ thể
```typescript
observer.update(eventType, data);
```

## Các pattern liên quan

- **Mediator**: Observer có thể được sử dụng để implement Mediator
- **Command**: Event objects trong Observer có thể là Commands
- **Strategy**: Observer có thể sử dụng different strategies để handle updates
- **State**: Subject state changes trigger Observer notifications
- **Template Method**: Observer update method có thể sử dụng Template Method

## Best Practices

1. **Avoid Memory Leaks**: Luôn detach observers khi không cần
2. **Exception Handling**: Handle exceptions trong observer updates
3. **Notification Order**: Không dựa vào thứ tự notification
4. **Performance**: Cân nhắc async notifications cho heavy operations
5. **Documentation**: Document observer contracts clearly
