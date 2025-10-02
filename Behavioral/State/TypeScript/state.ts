/**
 * State Pattern
 *
 * Cho phép một đối tượng thay đổi hành vi khi trạng thái nội bộ của nó thay đổi.
 * Đối tượng sẽ xuất hiện như thể nó đã thay đổi class của mình.
 */

// State interface
interface State {
    handle(context: Context): void;
}

// Abstract Context
abstract class Context {
    protected state: State;

    constructor(state: State) {
        this.transitionTo(state);
    }

    public transitionTo(state: State): void {
        console.log(`Context: Transitioning to ${state.constructor.name}`);
        this.state = state;
    }

    public request(): void {
        this.state.handle(this);
    }
}

// Concrete States
class ConcreteStateA implements State {
    public handle(context: Context): void {
        console.log('ConcreteStateA handles request.');
        console.log('ConcreteStateA wants to change the state of the context.');
        context.transitionTo(new ConcreteStateB());
    }
}

class ConcreteStateB implements State {
    public handle(context: Context): void {
        console.log('ConcreteStateB handles request.');
        console.log('ConcreteStateB wants to change the state of the context.');
        context.transitionTo(new ConcreteStateA());
    }
}

// Concrete Context
class SimpleContext extends Context {
    constructor() {
        super(new ConcreteStateA());
    }
}

// Real-world example: Vending Machine
console.log('=== State Pattern Demo ===\n');

const context = new SimpleContext();
context.request();
context.request();

// Vending Machine Example
console.log('\n=== Vending Machine Example ===\n');

interface VendingMachineState {
    insertCoin(machine: VendingMachine): void;
    selectProduct(machine: VendingMachine, product: string): void;
    dispenseProduct(machine: VendingMachine): void;
    refund(machine: VendingMachine): void;
}

class VendingMachine {
    private state: VendingMachineState;
    private balance: number = 0;
    private selectedProduct: string = '';
    private products: Map<string, { price: number; stock: number }> = new Map([
        ['Coke', { price: 1.50, stock: 5 }],
        ['Pepsi', { price: 1.50, stock: 3 }],
        ['Water', { price: 1.00, stock: 10 }],
        ['Chips', { price: 2.00, stock: 7 }]
    ]);

    constructor() {
        this.state = new IdleState();
    }

    public setState(state: VendingMachineState): void {
        console.log(`Machine state changed to: ${state.constructor.name}`);
        this.state = state;
    }

    public insertCoin(amount: number): void {
        console.log(`\nInserting coin: $${amount}`);
        this.balance += amount;
        console.log(`Current balance: $${this.balance.toFixed(2)}`);
        this.state.insertCoin(this);
    }

    public selectProduct(product: string): void {
        console.log(`\nSelecting product: ${product}`);
        this.state.selectProduct(this, product);
    }

    public dispenseProduct(): void {
        console.log(`\nDispensing product...`);
        this.state.dispenseProduct(this);
    }

    public refund(): void {
        console.log(`\nRequesting refund...`);
        this.state.refund(this);
    }

    public getBalance(): number {
        return this.balance;
    }

    public setBalance(balance: number): void {
        this.balance = balance;
    }

    public getSelectedProduct(): string {
        return this.selectedProduct;
    }

    public setSelectedProduct(product: string): void {
        this.selectedProduct = product;
    }

    public getProducts(): Map<string, { price: number; stock: number }> {
        return this.products;
    }

    public showProducts(): void {
        console.log('\n--- Available Products ---');
        for (const [name, info] of this.products.entries()) {
            console.log(`${name}: $${info.price.toFixed(2)} (Stock: ${info.stock})`);
        }
        console.log(`Current balance: $${this.balance.toFixed(2)}\n`);
    }
}

// Concrete States for Vending Machine
class IdleState implements VendingMachineState {
    insertCoin(machine: VendingMachine): void {
        machine.setState(new HasMoneyState());
    }

    selectProduct(machine: VendingMachine, product: string): void {
        console.log('Please insert coin first');
    }

    dispenseProduct(machine: VendingMachine): void {
        console.log('Please insert coin and select product first');
    }

    refund(machine: VendingMachine): void {
        console.log('No money to refund');
    }
}

class HasMoneyState implements VendingMachineState {
    insertCoin(machine: VendingMachine): void {
        console.log('Money added to balance');
        // Stay in same state
    }

    selectProduct(machine: VendingMachine, product: string): void {
        const products = machine.getProducts();
        const productInfo = products.get(product);

        if (!productInfo) {
            console.log(`Product ${product} not available`);
            return;
        }

        if (productInfo.stock === 0) {
            console.log(`${product} is out of stock`);
            return;
        }

        if (machine.getBalance() < productInfo.price) {
            console.log(`Insufficient funds. Need $${(productInfo.price - machine.getBalance()).toFixed(2)} more`);
            return;
        }

        machine.setSelectedProduct(product);
        machine.setState(new ProductSelectedState());
    }

    dispenseProduct(machine: VendingMachine): void {
        console.log('Please select a product first');
    }

    refund(machine: VendingMachine): void {
        console.log(`Refunding $${machine.getBalance().toFixed(2)}`);
        machine.setBalance(0);
        machine.setState(new IdleState());
    }
}

class ProductSelectedState implements VendingMachineState {
    insertCoin(machine: VendingMachine): void {
        console.log('Product already selected. Money added to balance');
    }

    selectProduct(machine: VendingMachine, product: string): void {
        console.log(`Changing selection to ${product}`);
        const products = machine.getProducts();
        const productInfo = products.get(product);

        if (productInfo && productInfo.stock > 0 && machine.getBalance() >= productInfo.price) {
            machine.setSelectedProduct(product);
        }
    }

    dispenseProduct(machine: VendingMachine): void {
        const selectedProduct = machine.getSelectedProduct();
        const products = machine.getProducts();
        const productInfo = products.get(selectedProduct);

        if (productInfo) {
            // Dispense product
            console.log(`Dispensing ${selectedProduct}`);

            // Update balance and stock
            machine.setBalance(machine.getBalance() - productInfo.price);
            productInfo.stock--;

            // Calculate change
            const change = machine.getBalance();
            if (change > 0) {
                console.log(`Returning change: $${change.toFixed(2)}`);
                machine.setBalance(0);
            }

            // Reset selection
            machine.setSelectedProduct('');

            // Transition to appropriate state
            machine.setState(new DispensingState());
        }
    }

    refund(machine: VendingMachine): void {
        console.log(`Refunding $${machine.getBalance().toFixed(2)}`);
        machine.setBalance(0);
        machine.setSelectedProduct('');
        machine.setState(new IdleState());
    }
}

class DispensingState implements VendingMachineState {
    insertCoin(machine: VendingMachine): void {
        console.log('Please wait, dispensing product...');
    }

    selectProduct(machine: VendingMachine, product: string): void {
        console.log('Please wait, dispensing product...');
    }

    dispenseProduct(machine: VendingMachine): void {
        console.log('Product dispensed successfully!');
        machine.setState(new IdleState());
    }

    refund(machine: VendingMachine): void {
        console.log('Cannot refund while dispensing');
    }
}

// Test Vending Machine
const vendingMachine = new VendingMachine();

vendingMachine.showProducts();

// Test various scenarios
console.log('=== Scenario 1: Normal Purchase ===');
vendingMachine.insertCoin(1.00);
vendingMachine.insertCoin(0.50);
vendingMachine.selectProduct('Coke');
vendingMachine.dispenseProduct();
vendingMachine.dispenseProduct(); // Complete dispensing

console.log('\n=== Scenario 2: Insufficient Funds ===');
vendingMachine.insertCoin(1.00);
vendingMachine.selectProduct('Chips'); // Costs $2.00

console.log('\n=== Scenario 3: Product Selection Before Money ===');
vendingMachine.refund(); // Clear balance first
vendingMachine.selectProduct('Water');

console.log('\n=== Scenario 4: Refund ===');
vendingMachine.insertCoin(2.00);
vendingMachine.refund();

// Traffic Light Example
console.log('\n=== Traffic Light Example ===\n');

interface TrafficLightState {
    handle(light: TrafficLight): void;
    getColor(): string;
    getDuration(): number;
}

class TrafficLight {
    private state: TrafficLightState;
    private timer: number = 0;

    constructor() {
        this.state = new RedLightState();
    }

    public setState(state: TrafficLightState): void {
        this.state = state;
        this.timer = this.state.getDuration();
        console.log(`Traffic light changed to ${this.state.getColor()} for ${this.timer} seconds`);
    }

    public tick(): void {
        this.timer--;
        console.log(`${this.state.getColor()} light: ${this.timer} seconds remaining`);

        if (this.timer <= 0) {
            this.state.handle(this);
        }
    }

    public getCurrentState(): string {
        return this.state.getColor();
    }
}

class RedLightState implements TrafficLightState {
    handle(light: TrafficLight): void {
        light.setState(new GreenLightState());
    }

    getColor(): string {
        return 'RED';
    }

    getDuration(): number {
        return 30; // 30 seconds
    }
}

class GreenLightState implements TrafficLightState {
    handle(light: TrafficLight): void {
        light.setState(new YellowLightState());
    }

    getColor(): string {
        return 'GREEN';
    }

    getDuration(): number {
        return 45; // 45 seconds
    }
}

class YellowLightState implements TrafficLightState {
    handle(light: TrafficLight): void {
        light.setState(new RedLightState());
    }

    getColor(): string {
        return 'YELLOW';
    }

    getDuration(): number {
        return 5; // 5 seconds
    }
}

// Test Traffic Light
const trafficLight = new TrafficLight();

console.log('Traffic light simulation (first 10 seconds):');
for (let i = 0; i < 10; i++) {
    trafficLight.tick();
}

// Game Character State Example
console.log('\n=== Game Character State Example ===\n');

interface CharacterState {
    move(character: GameCharacter): void;
    attack(character: GameCharacter): void;
    takeDamage(character: GameCharacter, damage: number): void;
    heal(character: GameCharacter, amount: number): void;
}

class GameCharacter {
    private state: CharacterState;
    private health: number = 100;
    private maxHealth: number = 100;
    private name: string;

    constructor(name: string) {
        this.name = name;
        this.state = new HealthyState();
    }

    public setState(state: CharacterState): void {
        console.log(`${this.name} state changed to: ${state.constructor.name}`);
        this.state = state;
    }

    public move(): void {
        this.state.move(this);
    }

    public attack(): void {
        this.state.attack(this);
    }

    public takeDamage(damage: number): void {
        this.state.takeDamage(this, damage);
    }

    public heal(amount: number): void {
        this.state.heal(this, amount);
    }

    public getHealth(): number {
        return this.health;
    }

    public setHealth(health: number): void {
        this.health = Math.max(0, Math.min(this.maxHealth, health));

        // State transitions based on health
        if (this.health === 0) {
            this.setState(new DeadState());
        } else if (this.health < 30) {
            if (!(this.state instanceof CriticalState)) {
                this.setState(new CriticalState());
            }
        } else if (this.health < 70) {
            if (!(this.state instanceof InjuredState)) {
                this.setState(new InjuredState());
            }
        } else {
            if (!(this.state instanceof HealthyState)) {
                this.setState(new HealthyState());
            }
        }
    }

    public getName(): string {
        return this.name;
    }

    public getStatus(): string {
        return `${this.name}: ${this.health}/${this.maxHealth} HP - ${this.state.constructor.name}`;
    }
}

class HealthyState implements CharacterState {
    move(character: GameCharacter): void {
        console.log(`${character.getName()} moves quickly and confidently`);
    }

    attack(character: GameCharacter): void {
        console.log(`${character.getName()} attacks with full power!`);
    }

    takeDamage(character: GameCharacter, damage: number): void {
        console.log(`${character.getName()} takes ${damage} damage`);
        character.setHealth(character.getHealth() - damage);
    }

    heal(character: GameCharacter, amount: number): void {
        console.log(`${character.getName()} heals for ${amount} HP`);
        character.setHealth(character.getHealth() + amount);
    }
}

class InjuredState implements CharacterState {
    move(character: GameCharacter): void {
        console.log(`${character.getName()} moves cautiously (injured)`);
    }

    attack(character: GameCharacter): void {
        console.log(`${character.getName()} attacks with reduced power (injured)`);
    }

    takeDamage(character: GameCharacter, damage: number): void {
        console.log(`${character.getName()} takes ${damage} damage (injured)`);
        character.setHealth(character.getHealth() - damage);
    }

    heal(character: GameCharacter, amount: number): void {
        console.log(`${character.getName()} heals for ${amount} HP (recovering)`);
        character.setHealth(character.getHealth() + amount);
    }
}

class CriticalState implements CharacterState {
    move(character: GameCharacter): void {
        console.log(`${character.getName()} barely moves (critical condition)`);
    }

    attack(character: GameCharacter): void {
        console.log(`${character.getName()} can barely attack (critical condition)`);
    }

    takeDamage(character: GameCharacter, damage: number): void {
        console.log(`${character.getName()} takes ${damage} damage (critical!)`);
        character.setHealth(character.getHealth() - damage);
    }

    heal(character: GameCharacter, amount: number): void {
        console.log(`${character.getName()} desperately heals for ${amount} HP`);
        character.setHealth(character.getHealth() + amount);
    }
}

class DeadState implements CharacterState {
    move(character: GameCharacter): void {
        console.log(`${character.getName()} cannot move (dead)`);
    }

    attack(character: GameCharacter): void {
        console.log(`${character.getName()} cannot attack (dead)`);
    }

    takeDamage(character: GameCharacter, damage: number): void {
        console.log(`${character.getName()} is already dead`);
    }

    heal(character: GameCharacter, amount: number): void {
        console.log(`${character.getName()} cannot be healed (dead)`);
    }
}

// Test Game Character
const hero = new GameCharacter('Hero');

console.log(hero.getStatus());
hero.move();
hero.attack();

console.log('\n--- Taking damage ---');
hero.takeDamage(40);
console.log(hero.getStatus());
hero.move();
hero.attack();

console.log('\n--- Taking more damage ---');
hero.takeDamage(50);
console.log(hero.getStatus());
hero.move();
hero.attack();

console.log('\n--- Final damage ---');
hero.takeDamage(20);
console.log(hero.getStatus());
hero.move();
hero.attack();
hero.heal(50); // Can't heal when dead

console.log('\n--- Healing scenario with new character ---');
const mage = new GameCharacter('Mage');
mage.takeDamage(80); // Critical state
console.log(mage.getStatus());
mage.heal(30); // Back to injured
console.log(mage.getStatus());
mage.heal(50); // Back to healthy
console.log(mage.getStatus());
