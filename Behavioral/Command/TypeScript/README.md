# Command Pattern

## Mô tả

Command Pattern là một behavioral design pattern chuyển đổi yêu cầu thành một đối tượng độc lập chứa tất cả thông tin về yêu cầu đó. Điều này cho phép bạn tham số hóa các phương thức với các yêu cầu khác nhau, xếp hàng đợi hoặc ghi log các yêu cầu, và hỗ trợ các hoạt động có thể hoàn tác.

## Vấn đề giải quyết

- Tách rời đối tượng gọi yêu cầu khỏi đối tượng xử lý yêu cầu
- Tham số hóa các đối tượng với các hoạt động khác nhau
- Xếp hàng đợi các yêu cầu, lên lịch thực hiện, hoặc thực hiện từ xa
- Hỗ trợ hoạt động hoàn tác (undo/redo)
- Ghi log các thay đổi để có thể khôi phục hệ thống sau sự cố

## Cấu trúc

```
Command (Interface)
├── execute(): void
└── undo(): void

ConcreteCommand
├── receiver: Receiver
├── execute(): void (calls receiver.action())
└── undo(): void (calls receiver.undoAction())

Invoker (Client)
├── command: Command
├── setCommand(command: Command)
└── executeCommand()

Receiver
├── action(): void
└── undoAction(): void
```

## Thành phần chính

- **Command**: Interface định nghĩa phương thức execute()
- **ConcreteCommand**: Implement Command interface, chứa receiver và thực hiện hoạt động
- **Receiver**: Đối tượng thực hiện công việc thực tế
- **Invoker**: Gọi command để thực hiện yêu cầu
- **Client**: Tạo ConcreteCommand và thiết lập receiver

## Ưu điểm

✅ **Single Responsibility Principle**: Tách rời các lớp gọi hoạt động khỏi các lớp thực hiện

✅ **Open/Closed Principle**: Có thể thêm command mới mà không thay đổi code cũ

✅ **Undo/Redo**: Dễ dàng implement hoạt động hoàn tác

✅ **Macro Commands**: Có thể kết hợp các command đơn giản thành complex command

✅ **Queuing**: Có thể xếp hàng đợi, log, hoặc gửi yêu cầu qua mạng

✅ **Decoupling**: Tách rời invoker và receiver

## Nhược điểm

❌ Code trở nên phức tạp hơn vì thêm một lớp mới giữa sender và receiver

❌ Số lượng class tăng lên đáng kể

## Khi nào sử dụng

- Khi muốn tham số hóa đối tượng với các hoạt động khác nhau
- Khi muốn xếp hàng đợi các hoạt động, lên lịch thực hiện, hoặc thực hiện từ xa
- Khi muốn implement hoạt động hoàn tác
- Khi muốn log các thay đổi để có thể replay chúng sau này
- Khi muốn hỗ trợ transactions (nhóm các hoạt động có thể rollback)

## Ví dụ thực tế

1. **GUI Applications**: Button clicks, menu actions
2. **Text Editors**: Undo/Redo functionality
3. **Remote Controls**: TV remote, smart home devices
4. **Database Transactions**: Commit/Rollback operations
5. **Game Development**: Player actions, replay system
6. **Web Applications**: HTTP requests, API calls
7. **Task Scheduling**: Job queues, batch processing

## Chạy code

```bash
# Compile TypeScript
tsc command.ts

# Run compiled JavaScript
node command.js

# Or run directly with ts-node
npx ts-node command.ts
```

## Kết quả mong đợi

```
=== Command Pattern Demo ===

------ Remote Control ------
[slot 0] LightOnCommand    LightOffCommand
[slot 1] LightOnCommand    LightOffCommand
[slot 2] FanOnCommand      FanOffCommand
[slot 3] NoCommand         NoCommand
[slot 4] NoCommand         NoCommand
[slot 5] NoCommand         NoCommand
[slot 6] NoCommand         NoCommand

Testing remote control:
Light is ON
Light is OFF
Light is ON
Fan is ON at speed 3

Testing undo:
Fan is OFF

Testing macro command:
Executing macro command...
Light is ON
Light is ON
Fan is ON at speed 3

Undoing party mode:
Undoing macro command...
Fan is OFF
Light is OFF
Light is OFF

=== Text Editor Example ===

Initial content: ""
After writing "Hello ": "Hello "
After writing "World": "Hello World"
After writing "!": "Hello World!"

Undo operations:
After undo: "Hello World"
After undo: "Hello "

Redo operations:
After redo: "Hello World"
After redo: "Hello World!"
```

## Biến thể

### Simple Command
Chỉ có execute() method, không có undo()

### Macro Command
Composite pattern - chứa nhiều command con

### Queued Command
Command được đưa vào queue để thực hiện sau

### Logged Command
Command được log để có thể replay

## Các pattern liên quan

- **Composite**: Macro commands sử dụng Composite pattern
- **Memento**: Có thể được sử dụng để implement undo
- **Strategy**: Command có thể được xem như Strategy với execute method
- **Observer**: Command có thể notify observers khi được execute
