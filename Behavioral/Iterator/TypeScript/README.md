# Iterator Pattern

## Mô tả

Iterator Pattern là một behavioral design pattern cung cấp một cách để truy cập tuần tự các phần tử của một đối tượng tập hợp mà không cần expose internal representation của nó. Pattern này cho phép duyệt qua collection một cách thống nhất.

## Vấn đề giải quyết

- Truy cập elements của collection mà không expose internal structure
- Hỗ trợ multiple traversal algorithms cho cùng một collection
- Cung cấp uniform interface để traverse different collections
- Tách rời traversal logic khỏi collection implementation
- Cho phép lazy evaluation và streaming data processing

## Cấu trúc

```
Iterator<T> (Interface)
├── next(): IteratorResult<T>
├── hasNext(): boolean
├── current(): T | null
└── reset(): void

ConcreteIterator<T>
├── collection: T[]
├── position: number
├── next(): IteratorResult<T>
├── hasNext(): boolean
├── current(): T | null
└── reset(): void

Iterable<T> (Interface)
└── createIterator(): Iterator<T>

ConcreteCollection<T>
├── items: T[]
├── add(item: T): void
├── remove(item: T): boolean
└── createIterator(): Iterator<T>
```

## Thành phần chính

- **Iterator**: Interface định nghĩa methods để traverse collection
- **ConcreteIterator**: Implement traversal algorithm cho specific collection type
- **Iterable**: Interface cho objects có thể tạo iterators
- **ConcreteCollection**: Collection class implement Iterable interface

## Ưu điểm

✅ **Single Responsibility Principle**: Tách traversal algorithms ra khỏi collections

✅ **Open/Closed Principle**: Có thể thêm new iterators và collections mà không thay đổi existing code

✅ **Uniform Interface**: Cùng một interface để traverse different types của collections

✅ **Multiple Traversals**: Có thể có multiple iterators trên cùng collection

✅ **Lazy Evaluation**: Có thể implement lazy loading và streaming

✅ **Encapsulation**: Collection's internal structure được giữ bí mật

## Nhược điểm

❌ Overkill cho simple collections như arrays

❌ Performance overhead so với direct access

❌ Memory overhead khi storing iterator state

❌ Có thể phức tạp với concurrent modifications

## Khi nào sử dụng

- Khi muốn truy cập collection's elements mà không expose internal structure
- Khi cần support multiple traversal algorithms
- Khi muốn provide uniform interface cho different collections
- Khi cần implement lazy evaluation hoặc streaming
- Khi collection structure có thể thay đổi nhưng traversal interface cần consistent

## Ví dụ thực tế

1. **Data Structures**: Arrays, Lists, Trees, Graphs traversal
2. **File Systems**: Directory traversal, file iteration
3. **Database**: Result set iteration, cursor-based pagination
4. **Media Players**: Playlist iteration với different play modes
5. **UI Components**: Menu items, list views, table rows
6. **Streaming Data**: Processing large datasets chunk by chunk
7. **Configuration**: Settings iteration, property traversal
8. **Game Development**: Inventory items, character abilities

## Các loại Iterator

### 1. Forward Iterator
Chỉ có thể di chuyển về phía trước
```typescript
interface ForwardIterator<T> {
    next(): IteratorResult<T>;
    hasNext(): boolean;
}
```

### 2. Bidirectional Iterator
Có thể di chuyển cả hai hướng
```typescript
interface BidirectionalIterator<T> extends ForwardIterator<T> {
    previous(): IteratorResult<T>;
    hasPrevious(): boolean;
}
```

### 3. Random Access Iterator
Có thể jump đến bất kỳ position nào
```typescript
interface RandomAccessIterator<T> extends BidirectionalIterator<T> {
    seek(position: number): void;
    getPosition(): number;
}
```

## Chạy code

```bash
# Compile TypeScript
tsc iterator.ts

# Run compiled JavaScript
node iterator.js

# Or run directly with ts-node
npx ts-node iterator.ts
```

## Kết quả mong đợi

```
=== Iterator Pattern Demo ===

Added book: "Design Patterns"
Added book: "Clean Code"
Added book: "Refactoring"
Added book: "The Pragmatic Programmer"

--- Iterating through books ---
Book: Design Patterns
Book: Clean Code
Book: Refactoring
Book: The Pragmatic Programmer

=== Tree Iterator Example ===

--- Depth-First Traversal ---
CEO
CTO
Dev Manager
Designer
CFO
Accountant
Analyst
CMO

--- Breadth-First Traversal ---
CEO
CTO
CFO
CMO
Dev Manager
Designer
Accountant
Analyst

=== Playlist Iterator Example ===

♪ Now playing: "Bohemian Rhapsody" by Queen
♪ Now playing: "Stairway to Heaven" by Led Zeppelin
♪ Now playing: "Hotel California" by Eagles

--- Shuffle Mode ---
🔀 Now playing: "Imagine" by John Lennon
🔀 Now playing: "Bohemian Rhapsody" by Queen
🔀 Now playing: "Hotel California" by Eagles
```

## Các biến thể nâng cao

### Filtered Iterator
Lọc elements dựa trên predicate
```typescript
class FilteredIterator<T> implements Iterator<T> {
    constructor(
        private baseIterator: Iterator<T>,
        private predicate: (item: T) => boolean
    ) {}
}
```

### Composite Iterator
Kết hợp multiple iterators
```typescript
class CompositeIterator<T> implements Iterator<T> {
    constructor(private iterators: Iterator<T>[]) {}
}
```

### Async Iterator
Cho async operations
```typescript
interface AsyncIterator<T> {
    next(): Promise<IteratorResult<T>>;
    hasNext(): Promise<boolean>;
}
```

### Range Iterator
Tạo sequence numbers
```typescript
class RangeIterator implements Iterator<number> {
    constructor(
        private start: number,
        private end: number,
        private step: number = 1
    ) {}
}
```

## ES6 Integration

### Symbol.iterator Support
```typescript
class Collection<T> implements Iterable<T> {
    *[Symbol.iterator](): IterableIterator<T> {
        for (const item of this.items) {
            yield item;
        }
    }
}

// Usage with for...of
for (const item of collection) {
    console.log(item);
}
```

### Generator Functions
```typescript
function* fibonacciIterator(max: number): IterableIterator<number> {
    let a = 0, b = 1;
    while (a <= max) {
        yield a;
        [a, b] = [b, a + b];
    }
}
```

## Performance Considerations

### Memory Usage
- Iterator state storage
- Collection reference holding
- Lazy vs eager evaluation

### Concurrent Modifications
```typescript
class ConcurrentSafeIterator<T> implements Iterator<T> {
    private version: number;

    constructor(private collection: VersionedCollection<T>) {
        this.version = collection.getVersion();
    }

    public next(): IteratorResult<T> {
        if (this.version !== this.collection.getVersion()) {
            throw new Error('Collection modified during iteration');
        }
        // Continue iteration...
    }
}
```

## Best Practices

1. **Fail-Fast**: Detect concurrent modifications và throw exceptions
2. **Resource Cleanup**: Properly dispose iterators when done
3. **Null Safety**: Handle null/undefined values gracefully
4. **Reset Capability**: Provide reset functionality cho reusability
5. **Error Handling**: Handle edge cases như empty collections
6. **Memory Management**: Avoid memory leaks trong long-running iterations
7. **Thread Safety**: Consider thread safety trong concurrent environments
8. **Performance**: Choose appropriate iterator type cho use case

## So sánh với các patterns khác

### Iterator vs Visitor
- **Iterator**: Traverses structure, client decides what to do với each element
- **Visitor**: Defines operations to perform on each element

### Iterator vs Composite
- **Iterator**: Provides way to traverse composite structures
- **Composite**: Defines hierarchical structure

### Iterator vs Strategy
- **Iterator**: Different ways to traverse same structure
- **Strategy**: Different algorithms cho same problem

## Các pattern liên quan

- **Composite**: Iterator often used to traverse composite structures
- **Factory Method**: Can be used to create appropriate iterators
- **Memento**: Can save iterator state for later restoration
- **Visitor**: Often used together để process elements during iteration
- **Command**: Iterator operations can be implemented as commands
