/**
 * Strategy Pattern
 *
 * Định nghĩa một họ các thuật toán, đóng gói từng thuật toán và làm cho chúng
 * có thể thay thế lẫn nhau. Strategy cho phép thuật toán thay đổi độc lập
 * với các client sử dụng nó.
 */

// Strategy interface
interface PaymentStrategy {
    pay(amount: number): void;
    validate(): boolean;
}

// Concrete Strategies
class CreditCardPayment implements PaymentStrategy {
    private cardNumber: string;
    private cvv: string;
    private expiryDate: string;

    constructor(cardNumber: string, cvv: string, expiryDate: string) {
        this.cardNumber = cardNumber;
        this.cvv = cvv;
        this.expiryDate = expiryDate;
    }

    public validate(): boolean {
        // Simple validation logic
        return this.cardNumber.length === 16 &&
               this.cvv.length === 3 &&
               this.expiryDate.length === 5;
    }

    public pay(amount: number): void {
        if (this.validate()) {
            console.log(`Paid $${amount} using Credit Card ending in ${this.cardNumber.slice(-4)}`);
        } else {
            console.log('Credit Card payment failed: Invalid card details');
        }
    }
}

class PayPalPayment implements PaymentStrategy {
    private email: string;
    private password: string;

    constructor(email: string, password: string) {
        this.email = email;
        this.password = password;
    }

    public validate(): boolean {
        return this.email.includes('@') && this.password.length >= 6;
    }

    public pay(amount: number): void {
        if (this.validate()) {
            console.log(`Paid $${amount} using PayPal account: ${this.email}`);
        } else {
            console.log('PayPal payment failed: Invalid credentials');
        }
    }
}

class BankTransferPayment implements PaymentStrategy {
    private accountNumber: string;
    private routingNumber: string;

    constructor(accountNumber: string, routingNumber: string) {
        this.accountNumber = accountNumber;
        this.routingNumber = routingNumber;
    }

    public validate(): boolean {
        return this.accountNumber.length >= 8 && this.routingNumber.length === 9;
    }

    public pay(amount: number): void {
        if (this.validate()) {
            console.log(`Paid $${amount} using Bank Transfer from account ${this.accountNumber}`);
        } else {
            console.log('Bank Transfer payment failed: Invalid account details');
        }
    }
}

class CryptocurrencyPayment implements PaymentStrategy {
    private walletAddress: string;
    private privateKey: string;

    constructor(walletAddress: string, privateKey: string) {
        this.walletAddress = walletAddress;
        this.privateKey = privateKey;
    }

    public validate(): boolean {
        return this.walletAddress.length === 42 && this.privateKey.length === 64;
    }

    public pay(amount: number): void {
        if (this.validate()) {
            console.log(`Paid $${amount} using Cryptocurrency from wallet ${this.walletAddress.slice(0, 6)}...`);
        } else {
            console.log('Cryptocurrency payment failed: Invalid wallet details');
        }
    }
}

// Context
class ShoppingCart {
    private items: { name: string; price: number }[] = [];
    private paymentStrategy: PaymentStrategy | null = null;

    public addItem(name: string, price: number): void {
        this.items.push({ name, price });
        console.log(`Added ${name} ($${price}) to cart`);
    }

    public removeItem(name: string): void {
        const index = this.items.findIndex(item => item.name === name);
        if (index > -1) {
            const removedItem = this.items.splice(index, 1)[0];
            console.log(`Removed ${removedItem.name} from cart`);
        }
    }

    public setPaymentStrategy(strategy: PaymentStrategy): void {
        this.paymentStrategy = strategy;
        console.log(`Payment method set to ${strategy.constructor.name}`);
    }

    public getTotalAmount(): number {
        return this.items.reduce((total, item) => total + item.price, 0);
    }

    public showItems(): void {
        console.log('\nCart Items:');
        this.items.forEach(item => {
            console.log(`- ${item.name}: $${item.price}`);
        });
        console.log(`Total: $${this.getTotalAmount()}`);
    }

    public checkout(): void {
        if (!this.paymentStrategy) {
            console.log('Please select a payment method before checkout');
            return;
        }

        const total = this.getTotalAmount();
        if (total === 0) {
            console.log('Cart is empty');
            return;
        }

        console.log(`\nProcessing payment of $${total}...`);
        this.paymentStrategy.pay(total);

        // Clear cart after successful payment
        if (this.paymentStrategy.validate()) {
            this.items = [];
            console.log('Cart cleared after successful payment\n');
        }
    }
}

// Usage Example
console.log('=== Strategy Pattern Demo ===\n');

const cart = new ShoppingCart();

// Add items to cart
cart.addItem('Laptop', 999.99);
cart.addItem('Mouse', 29.99);
cart.addItem('Keyboard', 79.99);

cart.showItems();

// Try different payment strategies
console.log('\n--- Testing Credit Card Payment ---');
const creditCard = new CreditCardPayment('1234567890123456', '123', '12/25');
cart.setPaymentStrategy(creditCard);
cart.checkout();

// Add more items
cart.addItem('Monitor', 299.99);
cart.addItem('USB Cable', 9.99);
cart.showItems();

console.log('\n--- Testing PayPal Payment ---');
const paypal = new PayPalPayment('user@example.com', 'password123');
cart.setPaymentStrategy(paypal);
cart.checkout();

// Test with invalid payment method
cart.addItem('Headphones', 149.99);
cart.showItems();

console.log('\n--- Testing Invalid Bank Transfer ---');
const invalidBankTransfer = new BankTransferPayment('123', '12345'); // Invalid details
cart.setPaymentStrategy(invalidBankTransfer);
cart.checkout();

console.log('\n--- Testing Valid Bank Transfer ---');
const validBankTransfer = new BankTransferPayment('12345678', '123456789');
cart.setPaymentStrategy(validBankTransfer);
cart.checkout();

// Real-world example: Sorting Strategies
console.log('\n=== Sorting Strategy Example ===\n');

interface SortStrategy<T> {
    sort(data: T[]): T[];
}

class BubbleSort<T> implements SortStrategy<T> {
    sort(data: T[]): T[] {
        console.log('Using Bubble Sort');
        const result = [...data];
        const n = result.length;

        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                if (result[j] > result[j + 1]) {
                    [result[j], result[j + 1]] = [result[j + 1], result[j]];
                }
            }
        }
        return result;
    }
}

class QuickSort<T> implements SortStrategy<T> {
    sort(data: T[]): T[] {
        console.log('Using Quick Sort');
        if (data.length <= 1) return [...data];

        const pivot = data[Math.floor(data.length / 2)];
        const left = data.filter(x => x < pivot);
        const middle = data.filter(x => x === pivot);
        const right = data.filter(x => x > pivot);

        return [...this.sort(left), ...middle, ...this.sort(right)];
    }
}

class MergeSort<T> implements SortStrategy<T> {
    sort(data: T[]): T[] {
        console.log('Using Merge Sort');
        if (data.length <= 1) return [...data];

        const mid = Math.floor(data.length / 2);
        const left = this.sort(data.slice(0, mid));
        const right = this.sort(data.slice(mid));

        return this.merge(left, right);
    }

    private merge(left: T[], right: T[]): T[] {
        const result: T[] = [];
        let i = 0, j = 0;

        while (i < left.length && j < right.length) {
            if (left[i] <= right[j]) {
                result.push(left[i++]);
            } else {
                result.push(right[j++]);
            }
        }

        return result.concat(left.slice(i)).concat(right.slice(j));
    }
}

class Sorter<T> {
    private strategy: SortStrategy<T>;

    constructor(strategy: SortStrategy<T>) {
        this.strategy = strategy;
    }

    public setStrategy(strategy: SortStrategy<T>): void {
        this.strategy = strategy;
    }

    public sort(data: T[]): T[] {
        return this.strategy.sort(data);
    }
}

// Test sorting strategies
const numbers = [64, 34, 25, 12, 22, 11, 90, 88, 76, 50, 42];
console.log('Original array:', numbers);

const sorter = new Sorter(new BubbleSort<number>());

// Test different sorting algorithms
console.log('\nBubble Sort Result:', sorter.sort(numbers));

sorter.setStrategy(new QuickSort<number>());
console.log('Quick Sort Result:', sorter.sort(numbers));

sorter.setStrategy(new MergeSort<number>());
console.log('Merge Sort Result:', sorter.sort(numbers));

// Compression Strategy Example
console.log('\n=== Compression Strategy Example ===\n');

interface CompressionStrategy {
    compress(data: string): string;
    decompress(data: string): string;
}

class ZipCompression implements CompressionStrategy {
    compress(data: string): string {
        console.log('Compressing using ZIP algorithm');
        return `ZIP(${data})`;
    }

    decompress(data: string): string {
        console.log('Decompressing using ZIP algorithm');
        return data.replace('ZIP(', '').replace(')', '');
    }
}

class RarCompression implements CompressionStrategy {
    compress(data: string): string {
        console.log('Compressing using RAR algorithm');
        return `RAR(${data})`;
    }

    decompress(data: string): string {
        console.log('Decompressing using RAR algorithm');
        return data.replace('RAR(', '').replace(')', '');
    }
}

class GzipCompression implements CompressionStrategy {
    compress(data: string): string {
        console.log('Compressing using GZIP algorithm');
        return `GZIP(${data})`;
    }

    decompress(data: string): string {
        console.log('Decompressing using GZIP algorithm');
        return data.replace('GZIP(', '').replace(')', '');
    }
}

class CompressionContext {
    private strategy: CompressionStrategy;

    constructor(strategy: CompressionStrategy) {
        this.strategy = strategy;
    }

    public setStrategy(strategy: CompressionStrategy): void {
        this.strategy = strategy;
    }

    public compress(data: string): string {
        return this.strategy.compress(data);
    }

    public decompress(data: string): string {
        return this.strategy.decompress(data);
    }
}

// Test compression strategies
const originalData = 'This is some sample data to compress';
console.log('Original data:', originalData);

const compressionContext = new CompressionContext(new ZipCompression());

let compressed = compressionContext.compress(originalData);
console.log('Compressed:', compressed);
console.log('Decompressed:', compressionContext.decompress(compressed));

console.log('\nSwitching to RAR compression:');
compressionContext.setStrategy(new RarCompression());
compressed = compressionContext.compress(originalData);
console.log('Compressed:', compressed);
console.log('Decompressed:', compressionContext.decompress(compressed));

console.log('\nSwitching to GZIP compression:');
compressionContext.setStrategy(new GzipCompression());
compressed = compressionContext.compress(originalData);
console.log('Compressed:', compressed);
console.log('Decompressed:', compressionContext.decompress(compressed));

// Navigation Strategy Example
console.log('\n=== Navigation Strategy Example ===\n');

interface NavigationStrategy {
    buildRoute(start: string, end: string): string[];
}

class WalkingNavigation implements NavigationStrategy {
    buildRoute(start: string, end: string): string[] {
        return [
            `Start walking from ${start}`,
            'Walk along the sidewalk',
            'Cross at pedestrian crossings',
            `Arrive at ${end} on foot`
        ];
    }
}

class DrivingNavigation implements NavigationStrategy {
    buildRoute(start: string, end: string): string[] {
        return [
            `Start driving from ${start}`,
            'Take the main road',
            'Follow highway signs',
            'Find parking near destination',
            `Arrive at ${end} by car`
        ];
    }
}

class PublicTransportNavigation implements NavigationStrategy {
    buildRoute(start: string, end: string): string[] {
        return [
            `Walk to nearest bus stop from ${start}`,
            'Take Bus #42',
            'Transfer to Metro Line A',
            'Exit at Central Station',
            `Walk to ${end}`
        ];
    }
}

class Navigator {
    private strategy: NavigationStrategy;

    constructor(strategy: NavigationStrategy) {
        this.strategy = strategy;
    }

    public setNavigationStrategy(strategy: NavigationStrategy): void {
        this.strategy = strategy;
    }

    public navigate(start: string, end: string): void {
        console.log(`\nNavigating from ${start} to ${end} using ${this.strategy.constructor.name}:`);
        const route = this.strategy.buildRoute(start, end);
        route.forEach((step, index) => {
            console.log(`${index + 1}. ${step}`);
        });
    }
}

// Test navigation strategies
const navigator = new Navigator(new WalkingNavigation());

navigator.navigate('Home', 'Office');

navigator.setNavigationStrategy(new DrivingNavigation());
navigator.navigate('Home', 'Mall');

navigator.setNavigationStrategy(new PublicTransportNavigation());
navigator.navigate('Home', 'Airport');
