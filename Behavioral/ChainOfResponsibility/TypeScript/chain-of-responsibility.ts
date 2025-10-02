/**
 * Chain of Responsibility Pattern
 *
 * Cho phép truyền yêu cầu qua một chuỗi các handler. Khi nhận được yêu cầu,
 * mỗi handler quyết định xử lý yêu cầu hoặc chuyển cho handler tiếp theo.
 */

// Abstract Handler
abstract class Handler {
    private nextHandler: Handler | null = null;

    public setNext(handler: Handler): Handler {
        this.nextHandler = handler;
        return handler;
    }

    public handle(request: string): string | null {
        if (this.nextHandler) {
            return this.nextHandler.handle(request);
        }
        return null;
    }
}

// Concrete Handlers
class DogHandler extends Handler {
    public handle(request: string): string | null {
        if (request === 'MeatBall') {
            return `Dog: I'll eat the ${request}.`;
        }
        return super.handle(request);
    }
}

class MonkeyHandler extends Handler {
    public handle(request: string): string | null {
        if (request === 'Banana') {
            return `Monkey: I'll eat the ${request}.`;
        }
        return super.handle(request);
    }
}

class SquirrelHandler extends Handler {
    public handle(request: string): string | null {
        if (request === 'Nut') {
            return `Squirrel: I'll eat the ${request}.`;
        }
        return super.handle(request);
    }
}

// Client Code
function clientCode(handler: Handler) {
    const foods = ['Nut', 'Banana', 'MeatBall', 'Coffee'];

    for (const food of foods) {
        console.log(`Client: Who wants a ${food}?`);

        const result = handler.handle(food);
        if (result) {
            console.log(`  ${result}`);
        } else {
            console.log(`  ${food} was left untouched.`);
        }
    }
}

// Usage Example
console.log('=== Chain of Responsibility Pattern Demo ===\n');

const monkey = new MonkeyHandler();
const squirrel = new SquirrelHandler();
const dog = new DogHandler();

// Thiết lập chuỗi: monkey -> squirrel -> dog
monkey.setNext(squirrel).setNext(dog);

console.log('Chain: Monkey > Squirrel > Dog\n');
clientCode(monkey);

console.log('\n');

console.log('Subchain: Squirrel > Dog\n');
clientCode(squirrel);

// Real-world example: Authentication Chain
console.log('\n=== Authentication Chain Example ===\n');

abstract class AuthHandler {
    private nextHandler: AuthHandler | null = null;

    public setNext(handler: AuthHandler): AuthHandler {
        this.nextHandler = handler;
        return handler;
    }

    public authenticate(credentials: AuthCredentials): AuthResult {
        if (this.nextHandler) {
            return this.nextHandler.authenticate(credentials);
        }
        return { success: false, message: 'Authentication failed' };
    }
}

interface AuthCredentials {
    username: string;
    password: string;
    token?: string;
    biometric?: string;
}

interface AuthResult {
    success: boolean;
    message: string;
    userId?: string;
}

class PasswordAuthHandler extends AuthHandler {
    public authenticate(credentials: AuthCredentials): AuthResult {
        if (credentials.username === 'admin' && credentials.password === 'password123') {
            return {
                success: true,
                message: 'Password authentication successful',
                userId: 'user_001'
            };
        }
        console.log('Password authentication failed, trying next handler...');
        return super.authenticate(credentials);
    }
}

class TokenAuthHandler extends AuthHandler {
    public authenticate(credentials: AuthCredentials): AuthResult {
        if (credentials.token === 'valid_token_xyz') {
            return {
                success: true,
                message: 'Token authentication successful',
                userId: 'user_002'
            };
        }
        console.log('Token authentication failed, trying next handler...');
        return super.authenticate(credentials);
    }
}

class BiometricAuthHandler extends AuthHandler {
    public authenticate(credentials: AuthCredentials): AuthResult {
        if (credentials.biometric === 'fingerprint_match') {
            return {
                success: true,
                message: 'Biometric authentication successful',
                userId: 'user_003'
            };
        }
        console.log('Biometric authentication failed, trying next handler...');
        return super.authenticate(credentials);
    }
}

// Setup authentication chain
const passwordAuth = new PasswordAuthHandler();
const tokenAuth = new TokenAuthHandler();
const biometricAuth = new BiometricAuthHandler();

passwordAuth.setNext(tokenAuth).setNext(biometricAuth);

// Test different authentication methods
const testCases = [
    { username: 'admin', password: 'password123' },
    { username: 'user', password: 'wrong', token: 'valid_token_xyz' },
    { username: 'guest', password: 'invalid', token: 'invalid', biometric: 'fingerprint_match' },
    { username: 'hacker', password: 'hack', token: 'fake', biometric: 'fake_print' }
];

testCases.forEach((credentials, index) => {
    console.log(`\nTest case ${index + 1}:`);
    console.log('Credentials:', credentials);

    const result = passwordAuth.authenticate(credentials);
    console.log('Result:', result);
});
