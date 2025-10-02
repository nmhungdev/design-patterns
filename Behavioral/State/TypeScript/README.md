# State Pattern

## Mô tả

State Pattern là một behavioral design pattern cho phép một đối tượng thay đổi hành vi khi trạng thái nội bộ của nó thay đổi. Đối tượng sẽ xuất hiện như thể nó đã thay đổi class của mình.

## Vấn đề giải quyết

- Tránh việc sử dụng nhiều câu lệnh if-else hoặc switch-case phức tạp cho state logic
- Quản lý các trạng thái phức tạp của đối tượng
- Đảm bảo object luôn ở trong trạng thái hợp lệ
- Tách biệt code cho từng trạng thái cụ thể
- Hỗ trợ state transitions một cách có tổ chức

## Cấu trúc

```
State (Interface)
└── handle(context: Context): void

ConcreteStateA
├── handle(context: Context): void
└── [may transition to ConcreteStateB]

ConcreteStateB
├── handle(context: Context): void
└── [may transition to ConcreteStateA]

Context
├── state: State
├── transitionTo(state: State): void
└── request(): void (delegates to state.handle())
```

## Thành phần chính

- **State**: Interface định nghĩa common interface cho tất cả concrete states
- **ConcreteState**: Implement behavior associated với một state cụ thể của Context
- **Context**: Maintain reference đến ConcreteState và delegate state-specific work cho nó

## Ưu điểm

✅ **Single Responsibility Principle**: Tách code của từng state vào separate classes

✅ **Open/Closed Principle**: Có thể thêm state mới mà không thay đổi existing classes

✅ **Eliminates Complex Conditionals**: Thay thế complex if-else statements

✅ **State Transitions**: Rõ ràng và có tổ chức

✅ **Maintainability**: Dễ maintain và debug từng state

✅ **Polymorphism**: Sử dụng polymorphism thay vì conditionals

## Nhược điểm

❌ Overkill nếu machine chỉ có ít states hoặc state transitions ít thay đổi

❌ Tăng số lượng classes trong system

❌ State transitions có thể trở nên phức tạp với nhiều states

## Khi nào sử dụng

- Khi object behavior thay đổi dựa trên internal state
- Khi có nhiều conditional statements dựa trên object's state
- Khi state transitions phức tạp và cần quản lý chặt chẽ
- Khi muốn encapsulate state-specific behavior
- Khi cần implement finite state machine

## Ví dụ thực tế

1. **Vending Machine**: Idle → HasMoney → ProductSelected → Dispensing
2. **Traffic Light**: Red → Green → Yellow → Red
3. **Game Character**: Healthy → Injured → Critical → Dead
4. **Order Processing**: Pending → Confirmed → Shipped → Delivered
5. **Media Player**: Stopped → Playing → Paused
6. **TCP Connection**: Closed → Listen → Established → Closing
7. **Document Workflow**: Draft → Review → Approved → Published
8. **ATM Machine**: Idle → CardInserted → PinEntered → Transaction

## Chạy code

```bash
# Compile TypeScript
tsc state.ts

# Run compiled JavaScript
node state.js

# Or run directly with ts-node
npx ts-node state.ts
```

## Kết quả mong đợi

```
=== State Pattern Demo ===

Context: Transitioning to ConcreteStateA
ConcreteStateA handles request.
ConcreteStateA wants to change the state of the context.
Context: Transitioning to ConcreteStateB
ConcreteStateB handles request.
ConcreteStateB wants to change the state of the context.
Context: Transitioning to ConcreteStateA

=== Vending Machine Example ===

--- Available Products ---
Coke: $1.50 (Stock: 5)
Pepsi: $1.50 (Stock: 3)
Water: $1.00 (Stock: 10)
Chips: $2.00 (Stock: 7)
Current balance: $0.00

=== Scenario 1: Normal Purchase ===

Inserting coin: $1
Current balance: $1.00
Machine state changed to: HasMoneyState

Inserting coin: $0.5
Current balance: $1.50
Money added to balance

Selecting product: Coke
Machine state changed to: ProductSelectedState

Dispensing product...
Dispensing Coke
Machine state changed to: DispensingState

Dispensing product...
Product dispensed successfully!
Machine state changed to: IdleState

=== Game Character State Example ===

Hero: 100/100 HP - HealthyState
Hero moves quickly and confidently
Hero attacks with full power!

--- Taking damage ---
Hero takes 40 damage
Hero state changed to: InjuredState
Hero: 60/100 HP - InjuredState
Hero moves cautiously (injured)
Hero attacks with reduced power (injured)
```

## Các biến thể

### State Machine with Enum
Sử dụng enum để define states
```typescript
enum MachineState {
    IDLE = 'idle',
    RUNNING = 'running',
    STOPPED = 'stopped'
}
```

### Hierarchical State Machine
States có thể có sub-states
```typescript
abstract class CompositeState implements State {
    protected subState: State;

    abstract handle(context: Context): void;
}
```

### State Factory
Tạo states thông qua factory pattern
```typescript
class StateFactory {
    static createState(type: string): State {
        switch(type) {
            case 'idle': return new IdleState();
            case 'active': return new ActiveState();
            default: throw new Error('Unknown state');
        }
    }
}
```

## So sánh với các patterns khác

### State vs Strategy
- **State**: Object behavior changes based on internal state, context aware of state changes
- **Strategy**: Different algorithms for same task, context doesn't change behavior

### State vs Command
- **State**: Encapsulates state-specific behavior and transitions
- **Command**: Encapsulates requests as objects, focuses on actions

### State vs Observer
- **State**: Internal state changes affect behavior
- **Observer**: External events trigger notifications to multiple objects

## State Transition Types

### 1. Self-Transition
State transitions to itself
```typescript
handle(context: Context): void {
    // Do some work
    context.transitionTo(new SameState());
}
```

### 2. Conditional Transition
Transition based on conditions
```typescript
handle(context: Context): void {
    if (condition) {
        context.transitionTo(new StateA());
    } else {
        context.transitionTo(new StateB());
    }
}
```

### 3. Automatic Transition
Transition happens automatically after time or events
```typescript
handle(context: Context): void {
    setTimeout(() => {
        context.transitionTo(new NextState());
    }, 1000);
}
```

## Best Practices

1. **State Interface**: Keep state interface minimal and focused
2. **Context Reference**: States should receive context as parameter, not store it
3. **Transition Logic**: Keep transition logic in states, not in context
4. **State Validation**: Validate state transitions to prevent invalid states
5. **Error Handling**: Handle invalid transitions gracefully
6. **Documentation**: Document state diagram and valid transitions
7. **Testing**: Test all possible state transitions
8. **Immutability**: Consider making state objects immutable

## Finite State Machine (FSM)

State pattern is often used to implement FSMs:

```
     coin inserted        product selected
Idle ————————————→ HasMoney ————————————→ ProductSelected
 ↑                    ↓                         ↓
 |               refund requested          dispense product
 |                    ↓                         ↓
 └————————————————————————————————————— Dispensing
                 product dispensed
```

## Các pattern liên quan

- **Strategy**: Similar structure but different intent
- **Command**: Both encapsulate behavior, State focuses on state-dependent behavior
- **Observer**: Can be used to notify when state changes
- **Singleton**: States are often implemented as singletons
- **Factory Method**: Can be used to create appropriate states
