# Memento Pattern

## Mô tả

Memento Pattern là một behavioral design pattern cho phép lưu trữ và khôi phục trạng thái trước đó của một đối tượng mà không vi phạm tính đóng gói. Pattern này hữu ích cho việc implement undo/redo functionality và checkpoint systems.

## Vấn đề giải quyết

- Lưu trữ snapshot của object state mà không expose internal structure
- Implement undo/redo operations một cách an toàn
- Tạo checkpoint system cho applications
- Khôi phục object về trạng thái trước đó khi cần thiết
- Duy trì encapsulation trong khi cho phép state management

## Cấu trúc

```
Memento (Interface)
├── getState(): any
├── getName(): string
└── getDate(): string

ConcreteMemento
├── state: any
├── getState(): any
├── getName(): string
└── getDate(): string

Originator
├── state: any
├── save(): Memento
├── restore(memento: Memento): void
└── doSomething(): void

Caretaker
├── mementos: Memento[]
├── backup(): void
├── undo(): void
└── showHistory(): void
```

## Thành phần chính

- **Memento**: Interface hoặc class chứa snapshot của Originator's state
- **Originator**: Object có state cần được lưu trữ, tạo và consume mementos
- **Caretaker**: Quản lý mementos nhưng không modify hoặc examine contents

## Ưu điểm

✅ **Encapsulation**: Không vi phạm encapsulation của originating object

✅ **Snapshot Isolation**: Mỗi memento độc lập với nhau

✅ **Undo/Redo Support**: Dễ dàng implement undo/redo functionality

✅ **State History**: Có thể lưu trữ multiple states và navigate qua chúng

✅ **Rollback Capability**: Cho phép rollback về any previous state

✅ **Immutability**: Mementos có thể được thiết kế immutable

## Nhược điểm

❌ Memory consumption cao nếu originator state lớn hoặc tạo mementos thường xuyên

❌ Caretaker phải track lifecycle của mementos để avoid memory leaks

❌ Performance overhead khi tạo và store large states

❌ Complexity tăng lên khi cần handle nested objects

## Khi nào sử dụng

- Khi cần implement undo/redo functionality
- Khi muốn tạo snapshot system cho application state
- Khi cần rollback operations trong transactions
- Khi muốn save/load game states hoặc application configurations
- Khi cần implement versioning system cho documents
- Khi muốn create backup points trong workflows

## Ví dụ thực tế

1. **Text Editors**: Undo/Redo operations, document versions
2. **Game Development**: Save/Load game states, checkpoints
3. **Configuration Management**: Settings snapshots, rollback configs
4. **Drawing Applications**: Canvas state history
5. **Database Transactions**: Transaction rollback, commit points
6. **IDE Development**: Code editor history, refactoring undo
7. **Web Browsers**: Back/Forward navigation, tab restoration
8. **Version Control**: Git commits, branch states

## Chạy code

```bash
# Compile TypeScript
tsc memento.ts

# Run compiled JavaScript
node memento.js

# Or run directly with ts-node
npx ts-node memento.ts
```

## Kết quả mong đợi

```
=== Memento Pattern Demo ===

Originator: My initial state is: Super-duper-super-puper-super.

Caretaker: Saving Originator's state...
Originator: I'm doing something important.
Originator: My state has changed to: rItajgMXcmjdojYkOGWQvpxbkkGpbqiR

Caretaker: Saving Originator's state...
Originator: I'm doing something important.
Originator: My state has changed to: vYdqGqdulOsaAuqnlYWzFGvukNKHgkUW

=== Text Editor Example ===

💾 State saved (1/1)
Typed: "Hello" | Content: "Hello"
💾 State saved (2/2)
Typed: " World" | Content: "Hello World"
💾 State saved (3/3)

📜 Edit History:
   1. "" | Cursor: 0
   2. "Hello" | Cursor: 5
👉 3. "Hello World" | Cursor: 11

--- Undo Operations ---
↶ Undo successful (2/3)
Restored | Content: "Hello" | Cursor: 5
```

## Các biến thể

### Incremental Memento
Chỉ lưu changes thay vì full state
```typescript
interface IncrementalMemento {
    getChanges(): Record<string, any>;
    applyTo(object: any): void;
}
```

### Compressed Memento
Nén data để tiết kiệm memory
```typescript
class CompressedMemento implements Memento {
    private compressedState: string;

    constructor(state: any) {
        this.compressedState = this.compress(JSON.stringify(state));
    }
}
```

### Hierarchical Memento
Cho nested objects với multiple levels
```typescript
class HierarchicalMemento {
    private childMementos: Map<string, Memento> = new Map();

    public addChildMemento(key: string, memento: Memento): void {
        this.childMementos.set(key, memento);
    }
}
```

## Implementation Patterns

### Command + Memento
Kết hợp với Command pattern cho complex undo/redo
```typescript
class CommandWithMemento implements Command {
    private beforeState: Memento;

    execute(): void {
        this.beforeState = this.receiver.save();
        // Execute command
    }

    undo(): void {
        this.receiver.restore(this.beforeState);
    }
}
```

### Observer + Memento
Notify observers khi state changes
```typescript
class ObservableOriginator extends Originator {
    private observers: Observer[] = [];

    public restore(memento: Memento): void {
        super.restore(memento);
        this.notifyObservers();
    }
}
```

## Memory Management

### Limiting History Size
```typescript
class LimitedCaretaker {
    private maxSize: number = 10;

    public backup(): void {
        this.mementos.push(this.originator.save());

        if (this.mementos.length > this.maxSize) {
            this.mementos.shift(); // Remove oldest
        }
    }
}
```

### Lazy Loading
```typescript
class LazyMemento implements Memento {
    private stateLoader: () => any;
    private cachedState?: any;

    public getState(): any {
        if (!this.cachedState) {
            this.cachedState = this.stateLoader();
        }
        return this.cachedState;
    }
}
```

## Best Practices

1. **Immutable Mementos**: Make mementos immutable to prevent corruption
2. **Deep Copy**: Ensure deep copying of complex objects in mementos
3. **Memory Limits**: Set limits on history size to prevent memory issues
4. **Lazy Loading**: Load memento data only when needed for large states
5. **Compression**: Use compression for large state objects
6. **Cleanup**: Implement proper cleanup for unused mementos
7. **Validation**: Validate memento data before restoration
8. **Error Handling**: Handle restore failures gracefully

## Security Considerations

- **Sensitive Data**: Avoid storing sensitive information in mementos
- **Access Control**: Implement proper access controls for memento operations
- **Encryption**: Consider encrypting mementos containing sensitive data
- **Audit Trail**: Log memento operations for security auditing

## Các pattern liên quan

- **Command**: Often used together for undo/redo functionality
- **Prototype**: Can be used to create memento copies
- **Iterator**: Can be used to traverse memento history
- **Observer**: Can notify when states are restored
- **State**: Memento can save State pattern's current state
- **Strategy**: Different strategies for memento storage and retrieval
