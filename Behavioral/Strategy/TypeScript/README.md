# Strategy Pattern

## Mô tả

Strategy Pattern là một behavioral design pattern định nghĩa một họ các thuật toán, đóng gói từng thuật toán và làm cho chúng có thể thay thế lẫn nhau. Strategy cho phép thuật toán thay đổi độc lập với các client sử dụng nó.

## Vấn đề giải quyết

- Tránh việc sử dụng nhiều câu lệnh if-else hoặc switch-case phức tạp
- Cho phép chọn thuật toán tại runtime
- Tách rời implementation của thuật toán khỏi client code
- Hỗ trợ Open/Closed Principle
- Làm cho code dễ maintain và extend

## Cấu trúc

```
Strategy (Interface)
└── execute(): result

ConcreteStrategyA
└── execute(): result (implements specific algorithm A)

ConcreteStrategyB
└── execute(): result (implements specific algorithm B)

Context
├── strategy: Strategy
├── setStrategy(strategy: Strategy): void
└── executeStrategy(): result (delegates to strategy.execute())
```

## Thành phần chính

- **Strategy**: Interface định nghĩa common interface cho tất cả concrete strategies
- **ConcreteStrategy**: Implement các algorithm khác nhau sử dụng Strategy interface
- **Context**: Maintain reference đến Strategy object và delegate work cho nó

## Ưu điểm

✅ **Open/Closed Principle**: Có thể thêm strategy mới mà không thay đổi existing code

✅ **Single Responsibility Principle**: Tách riêng algorithms khỏi business logic

✅ **Runtime Selection**: Có thể thay đổi algorithm tại runtime

✅ **Code Reusability**: Strategies có thể được tái sử dụng trong nhiều contexts

✅ **Testability**: Dễ dàng test từng strategy độc lập

✅ **Eliminates Conditionals**: Thay thế complex if-else statements

## Nhược điểm

❌ Client phải biết về các strategies khác nhau để chọn đúng

❌ Tăng số lượng objects trong system

❌ Overhead nếu strategies đơn giản và ít thay đổi

❌ Communication overhead giữa Context và Strategy

## Khi nào sử dụng

- Khi có nhiều cách để thực hiện một task
- Khi muốn switch algorithms tại runtime
- Khi có nhiều conditional statements cho cùng một loại behavior
- Khi muốn hide implementation details của algorithms
- Khi các algorithms có thể thay đổi tần xuyên

## Ví dụ thực tế

1. **Payment Processing**: Credit Card, PayPal, Bank Transfer
2. **Sorting Algorithms**: Quick Sort, Merge Sort, Bubble Sort
3. **Compression**: ZIP, RAR, GZIP algorithms
4. **Authentication**: Username/Password, OAuth, Biometric
5. **Navigation**: Walking, Driving, Public Transport
6. **Image Processing**: Different filters and effects
7. **Game AI**: Different difficulty levels or behaviors
8. **Data Validation**: Different validation rules
9. **Logging**: Console, File, Database logging
10. **Caching**: Memory, Redis, Database caching

## Chạy code

```bash
# Compile TypeScript
tsc strategy.ts

# Run compiled JavaScript
node strategy.js

# Or run directly with ts-node
npx ts-node strategy.ts
```

## Kết quả mong đợi

```
=== Strategy Pattern Demo ===

Added Laptop ($999.99) to cart
Added Mouse ($29.99) to cart
Added Keyboard ($79.99) to cart

Cart Items:
- Laptop: $999.99
- Mouse: $29.99
- Keyboard: $79.99
Total: $1109.97

--- Testing Credit Card Payment ---
Payment method set to CreditCardPayment
Processing payment of $1109.97...
Paid $1109.97 using Credit Card ending in 3456
Cart cleared after successful payment

=== Sorting Strategy Example ===

Original array: [64, 34, 25, 12, 22, 11, 90, 88, 76, 50, 42]

Using Bubble Sort
Bubble Sort Result: [11, 12, 22, 25, 34, 42, 50, 64, 76, 88, 90]

Using Quick Sort
Quick Sort Result: [11, 12, 22, 25, 34, 42, 50, 64, 76, 88, 90]

=== Navigation Strategy Example ===

Navigating from Home to Office using WalkingNavigation:
1. Start walking from Home
2. Walk along the sidewalk
3. Cross at pedestrian crossings
4. Arrive at Office on foot
```

## Các biến thể

### Function-based Strategy
Sử dụng functions thay vì classes
```typescript
type SortStrategy<T> = (data: T[]) => T[];

const bubbleSort: SortStrategy<number> = (data) => {
    // Implementation
};
```

### Parameter-based Strategy
Pass algorithm as parameter
```typescript
class Sorter {
    sort<T>(data: T[], algorithm: (data: T[]) => T[]): T[] {
        return algorithm(data);
    }
}
```

### Strategy Factory
Tạo strategies thông qua factory
```typescript
class StrategyFactory {
    static create(type: string): PaymentStrategy {
        switch(type) {
            case 'credit': return new CreditCardPayment();
            case 'paypal': return new PayPalPayment();
            default: throw new Error('Unknown strategy');
        }
    }
}
```

## So sánh với các patterns khác

### Strategy vs State
- **Strategy**: Focuses on algorithms, context doesn't change
- **State**: Focuses on state changes, behavior changes with state

### Strategy vs Command
- **Strategy**: Different ways to do the same thing
- **Command**: Encapsulates requests as objects

### Strategy vs Template Method
- **Strategy**: Uses composition, algorithms completely independent
- **Template Method**: Uses inheritance, algorithms share common structure

## Best Practices

1. **Interface Segregation**: Keep strategy interfaces focused and minimal
2. **Naming Convention**: Use descriptive names for strategies
3. **Default Strategy**: Provide sensible default strategy
4. **Validation**: Validate strategy parameters in concrete implementations
5. **Documentation**: Document when to use each strategy
6. **Testing**: Test each strategy independently and context switching
7. **Performance**: Consider performance implications of strategy switching

## Các pattern liên quan

- **Factory Method**: Can be used to create appropriate strategies
- **State**: Similar structure but different intent
- **Command**: Both encapsulate behavior, but Command focuses on requests
- **Template Method**: Alternative approach using inheritance instead of composition
- **Decorator**: Both use composition but Decorator adds behavior
