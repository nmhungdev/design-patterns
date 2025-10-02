# Chain of Responsibility Pattern

## Mô tả

Chain of Responsibility là một behavioral design pattern cho phép bạn truyền yêu cầu qua một chuỗi các handler. Khi nhận được yêu cầu, mỗi handler quyết định xử lý yêu cầu đó hoặc chuyển cho handler tiếp theo trong chuỗi.

## Vấn đề giải quyết

- Tách rời người gửi yêu cầu khỏi người nhận yêu cầu
- Cho phép nhiều đối tượng có cơ hội xử lý yêu cầu
- Tạo chuỗi xử lý động và linh hoạt
- Tránh việc coupling cứng giữa sender và receiver

## Cấu trúc

```
Handler (Abstract)
├── setNext(handler): Handler
└── handle(request): result

ConcreteHandler1
├── handle(request): result
└── [calls super.handle() if can't handle]

ConcreteHandler2
├── handle(request): result
└── [calls super.handle() if can't handle]
```

## Ưu điểm

✅ **Single Responsibility Principle**: Mỗi handler chỉ xử lý một loại yêu cầu cụ thể

✅ **Open/Closed Principle**: Có thể thêm handler mới mà không thay đổi code cũ

✅ **Flexibility**: Có thể thay đổi thứ tự xử lý động

✅ **Decoupling**: Tách rời sender và receiver

## Nhược điểm

❌ Một số yêu cầu có thể không được xử lý

❌ Khó debug khi chuỗi quá dài

❌ Performance có thể bị ảnh hưởng với chuỗi dài

## Khi nào sử dụng

- Khi chương trình cần xử lý nhiều loại yêu cầu khác nhau
- Khi không biết trước loại yêu cầu và handler cụ thể
- Khi muốn thực hiện nhiều handler theo thứ tự cụ thể
- Khi tập hợp các handler có thể thay đổi động

## Ví dụ thực tế

1. **Authentication System**: Password → Token → Biometric
2. **Middleware Pipeline**: Logging → Authentication → Authorization → Business Logic
3. **Event Handling**: UI Event → Component Handler → Parent Handler
4. **Request Processing**: Cache → Database → External API
5. **Validation Chain**: Format → Business Rules → Security Check

## Chạy code

```bash
# Compile TypeScript
tsc chain-of-responsibility.ts

# Run compiled JavaScript
node chain-of-responsibility.js

# Or run directly with ts-node
npx ts-node chain-of-responsibility.ts
```

## Kết quả mong đợi

```
=== Chain of Responsibility Pattern Demo ===

Chain: Monkey > Squirrel > Dog

Client: Who wants a Nut?
  Squirrel: I'll eat the Nut.
Client: Who wants a Banana?
  Monkey: I'll eat the Banana.
Client: Who wants a MeatBall?
  Dog: I'll eat the MeatBall.
Client: Who wants a Coffee?
  Coffee was left untouched.

=== Authentication Chain Example ===

Test case 1:
Credentials: { username: 'admin', password: 'password123' }
Result: { success: true, message: 'Password authentication successful', userId: 'user_001' }

Test case 2:
Credentials: { username: 'user', password: 'wrong', token: 'valid_token_xyz' }
Password authentication failed, trying next handler...
Result: { success: true, message: 'Token authentication successful', userId: 'user_002' }
```

## Các pattern liên quan

- **Command**: Chain of Responsibility có thể được sử dụng cùng với Command để xử lý các command
- **Composite**: Thường được sử dụng cùng với Composite trong GUI frameworks
- **Decorator**: Cả hai đều dựa trên composition để thêm chức năng
