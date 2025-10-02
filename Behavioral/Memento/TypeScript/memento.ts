/**
 * Memento Pattern
 *
 * Cho phép lưu trữ và khôi phục trạng thái trước đó của một đối tượng mà không
 * vi phạm tính đóng gói. Pattern này hữu ích cho việc implement undo/redo functionality.
 */

// Memento interface - chứa state snapshot
interface Memento {
    getState(): string;
    getName(): string;
    getDate(): string;
}

// Concrete Memento
class ConcreteMemento implements Memento {
    private state: string;
    private date: string;

    constructor(state: string) {
        this.state = state;
        this.date = new Date().toISOString().slice(0, 19).replace('T', ' ');
    }

    public getState(): string {
        return this.state;
    }

    public getName(): string {
        return `${this.date} / (${this.state.substr(0, 9)}...)`;
    }

    public getDate(): string {
        return this.date;
    }
}

// Originator - đối tượng có state cần được lưu
class Originator {
    private state: string = '';

    constructor(state: string) {
        this.state = state;
        console.log(`Originator: My initial state is: ${state}`);
    }

    public doSomething(): void {
        console.log('Originator: I\'m doing something important.');
        this.state = this.generateRandomString(30);
        console.log(`Originator: My state has changed to: ${this.state}`);
    }

    private generateRandomString(length: number = 10): string {
        const charSet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
        return Array
            .apply(null, { length } as any)
            .map(() => charSet.charAt(Math.floor(Math.random() * charSet.length)))
            .join('');
    }

    public save(): Memento {
        return new ConcreteMemento(this.state);
    }

    public restore(memento: Memento): void {
        this.state = memento.getState();
        console.log(`Originator: My state has changed to: ${this.state}`);
    }

    public getState(): string {
        return this.state;
    }
}

// Caretaker - quản lý mementos
class Caretaker {
    private mementos: Memento[] = [];
    private originator: Originator;

    constructor(originator: Originator) {
        this.originator = originator;
    }

    public backup(): void {
        console.log('\nCaretaker: Saving Originator\'s state...');
        this.mementos.push(this.originator.save());
    }

    public undo(): void {
        if (!this.mementos.length) {
            console.log('Caretaker: No mementos to restore.');
            return;
        }

        const memento = this.mementos.pop()!;
        console.log(`Caretaker: Restoring state to: ${memento.getName()}`);

        try {
            this.originator.restore(memento);
        } catch (e) {
            this.undo();
        }
    }

    public showHistory(): void {
        console.log('Caretaker: Here\'s the list of mementos:');
        for (const memento of this.mementos) {
            console.log(memento.getName());
        }
    }
}

// Usage Example
console.log('=== Memento Pattern Demo ===\n');

const originator = new Originator('Super-duper-super-puper-super.');
const caretaker = new Caretaker(originator);

caretaker.backup();
originator.doSomething();

caretaker.backup();
originator.doSomething();

caretaker.backup();
originator.doSomething();

console.log();
caretaker.showHistory();

console.log('\nClient: Now, let\'s rollback!\n');
caretaker.undo();

console.log('\nClient: Once more!\n');
caretaker.undo();

// Real-world example: Text Editor
console.log('\n=== Text Editor Example ===\n');

interface EditorMemento {
    getContent(): string;
    getCursorPosition(): number;
    getTimestamp(): Date;
}

class EditorState implements EditorMemento {
    private content: string;
    private cursorPosition: number;
    private timestamp: Date;

    constructor(content: string, cursorPosition: number) {
        this.content = content;
        this.cursorPosition = cursorPosition;
        this.timestamp = new Date();
    }

    public getContent(): string {
        return this.content;
    }

    public getCursorPosition(): number {
        return this.cursorPosition;
    }

    public getTimestamp(): Date {
        return this.timestamp;
    }
}

class TextEditor {
    private content: string = '';
    private cursorPosition: number = 0;

    public type(text: string): void {
        const before = this.content.substring(0, this.cursorPosition);
        const after = this.content.substring(this.cursorPosition);
        this.content = before + text + after;
        this.cursorPosition += text.length;
        console.log(`Typed: "${text}" | Content: "${this.content}"`);
    }

    public delete(length: number): void {
        if (this.cursorPosition >= length) {
            const before = this.content.substring(0, this.cursorPosition - length);
            const after = this.content.substring(this.cursorPosition);
            this.content = before + after;
            this.cursorPosition -= length;
            console.log(`Deleted ${length} chars | Content: "${this.content}"`);
        }
    }

    public moveCursor(position: number): void {
        this.cursorPosition = Math.max(0, Math.min(this.content.length, position));
        console.log(`Cursor moved to position: ${this.cursorPosition}`);
    }

    public save(): EditorMemento {
        return new EditorState(this.content, this.cursorPosition);
    }

    public restore(memento: EditorMemento): void {
        this.content = memento.getContent();
        this.cursorPosition = memento.getCursorPosition();
        console.log(`Restored | Content: "${this.content}" | Cursor: ${this.cursorPosition}`);
    }

    public getContent(): string {
        return this.content;
    }

    public getCursorPosition(): number {
        return this.cursorPosition;
    }
}

class EditorHistory {
    private history: EditorMemento[] = [];
    private currentIndex: number = -1;
    private editor: TextEditor;

    constructor(editor: TextEditor) {
        this.editor = editor;
    }

    public save(): void {
        // Remove any states after current index (for redo functionality)
        this.history = this.history.slice(0, this.currentIndex + 1);

        // Add new state
        this.history.push(this.editor.save());
        this.currentIndex++;

        console.log(`💾 State saved (${this.currentIndex + 1}/${this.history.length})`);
    }

    public undo(): boolean {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.editor.restore(this.history[this.currentIndex]);
            console.log(`↶ Undo successful (${this.currentIndex + 1}/${this.history.length})`);
            return true;
        }
        console.log('↶ Nothing to undo');
        return false;
    }

    public redo(): boolean {
        if (this.currentIndex < this.history.length - 1) {
            this.currentIndex++;
            this.editor.restore(this.history[this.currentIndex]);
            console.log(`↷ Redo successful (${this.currentIndex + 1}/${this.history.length})`);
            return true;
        }
        console.log('↷ Nothing to redo');
        return false;
    }

    public showHistory(): void {
        console.log('\n📜 Edit History:');
        this.history.forEach((memento, index) => {
            const indicator = index === this.currentIndex ? '👉' : '  ';
            const preview = memento.getContent().substring(0, 20) + (memento.getContent().length > 20 ? '...' : '');
            console.log(`${indicator} ${index + 1}. "${preview}" | Cursor: ${memento.getCursorPosition()}`);
        });
    }
}

// Test Text Editor
const editor = new TextEditor();
const history = new EditorHistory(editor);

// Initial state
history.save();

console.log('\n--- Editing Session ---');
editor.type('Hello');
history.save();

editor.type(' World');
history.save();

editor.type('!');
history.save();

editor.moveCursor(5); // Move between "Hello" and " World!"
history.save();

editor.type(' Beautiful');
history.save();

history.showHistory();

console.log('\n--- Undo Operations ---');
history.undo(); // Remove " Beautiful"
history.undo(); // Move cursor back
history.undo(); // Remove "!"

console.log('\n--- Redo Operations ---');
history.redo(); // Add "!" back
history.redo(); // Move cursor forward

history.showHistory();

// Game State Example
console.log('\n=== Game State Example ===\n');

interface GameMemento {
    getLevel(): number;
    getScore(): number;
    getHealth(): number;
    getPosition(): { x: number; y: number };
    getInventory(): string[];
}

class GameState implements GameMemento {
    private level: number;
    private score: number;
    private health: number;
    private position: { x: number; y: number };
    private inventory: string[];

    constructor(level: number, score: number, health: number, position: { x: number; y: number }, inventory: string[]) {
        this.level = level;
        this.score = score;
        this.health = health;
        this.position = { ...position };
        this.inventory = [...inventory];
    }

    public getLevel(): number { return this.level; }
    public getScore(): number { return this.score; }
    public getHealth(): number { return this.health; }
    public getPosition(): { x: number; y: number } { return { ...this.position }; }
    public getInventory(): string[] { return [...this.inventory]; }
}

class GameEngine {
    private level: number = 1;
    private score: number = 0;
    private health: number = 100;
    private position: { x: number; y: number } = { x: 0, y: 0 };
    private inventory: string[] = [];

    public movePlayer(x: number, y: number): void {
        this.position.x += x;
        this.position.y += y;
        console.log(`Player moved to (${this.position.x}, ${this.position.y})`);
    }

    public addScore(points: number): void {
        this.score += points;
        console.log(`Score increased by ${points}. Total: ${this.score}`);
    }

    public takeDamage(damage: number): void {
        this.health -= damage;
        this.health = Math.max(0, this.health);
        console.log(`Player took ${damage} damage. Health: ${this.health}`);
    }

    public addItem(item: string): void {
        this.inventory.push(item);
        console.log(`Added ${item} to inventory`);
    }

    public levelUp(): void {
        this.level++;
        this.health = 100; // Full health on level up
        console.log(`Level up! Now at level ${this.level}`);
    }

    public save(): GameMemento {
        return new GameState(this.level, this.score, this.health, this.position, this.inventory);
    }

    public restore(memento: GameMemento): void {
        this.level = memento.getLevel();
        this.score = memento.getScore();
        this.health = memento.getHealth();
        this.position = memento.getPosition();
        this.inventory = memento.getInventory();
        console.log(`Game restored | Level: ${this.level} | Score: ${this.score} | Health: ${this.health}`);
    }

    public getStatus(): string {
        return `Level: ${this.level}, Score: ${this.score}, Health: ${this.health}, Position: (${this.position.x}, ${this.position.y}), Items: [${this.inventory.join(', ')}]`;
    }
}

class SaveManager {
    private saves: Map<string, GameMemento> = new Map();
    private autoSaves: GameMemento[] = [];
    private game: GameEngine;

    constructor(game: GameEngine) {
        this.game = game;
    }

    public saveGame(saveName: string): void {
        this.saves.set(saveName, this.game.save());
        console.log(`💾 Game saved as: ${saveName}`);
    }

    public loadGame(saveName: string): boolean {
        const save = this.saves.get(saveName);
        if (save) {
            this.game.restore(save);
            console.log(`📁 Game loaded from: ${saveName}`);
            return true;
        }
        console.log(`❌ Save file "${saveName}" not found`);
        return false;
    }

    public autoSave(): void {
        this.autoSaves.push(this.game.save());
        // Keep only last 5 auto-saves
        if (this.autoSaves.length > 5) {
            this.autoSaves.shift();
        }
        console.log(`🔄 Auto-saved (${this.autoSaves.length}/5)`);
    }

    public loadAutoSave(index: number): boolean {
        if (index >= 0 && index < this.autoSaves.length) {
            this.game.restore(this.autoSaves[this.autoSaves.length - 1 - index]);
            console.log(`🔄 Loaded auto-save ${index + 1}`);
            return true;
        }
        console.log(`❌ Auto-save ${index + 1} not found`);
        return false;
    }

    public listSaves(): void {
        console.log('\n💾 Saved Games:');
        for (const [name] of this.saves) {
            console.log(`  - ${name}`);
        }
        console.log(`\n🔄 Auto-saves: ${this.autoSaves.length}/5 available`);
    }
}

// Test Game State
const game = new GameEngine();
const saveManager = new SaveManager(game);

console.log('Initial state:', game.getStatus());
saveManager.autoSave();

console.log('\n--- Playing Game ---');
game.movePlayer(5, 3);
game.addScore(100);
game.addItem('Sword');
saveManager.saveGame('checkpoint1');

game.movePlayer(2, -1);
game.addScore(50);
game.addItem('Shield');
game.takeDamage(20);
saveManager.autoSave();

game.levelUp();
game.addScore(200);
game.addItem('Potion');
saveManager.saveGame('level2_start');

console.log('\nCurrent state:', game.getStatus());

console.log('\n--- Loading Previous Save ---');
saveManager.listSaves();
saveManager.loadGame('checkpoint1');
console.log('After loading checkpoint1:', game.getStatus());

console.log('\n--- Loading Auto-save ---');
saveManager.loadAutoSave(0); // Load most recent auto-save
console.log('After loading auto-save:', game.getStatus());

// Configuration Manager Example
console.log('\n=== Configuration Manager Example ===\n');

interface ConfigMemento {
    getSettings(): Record<string, any>;
    getName(): string;
    getTimestamp(): Date;
}

class ConfigSnapshot implements ConfigMemento {
    private settings: Record<string, any>;
    private name: string;
    private timestamp: Date;

    constructor(settings: Record<string, any>, name: string = 'auto') {
        this.settings = JSON.parse(JSON.stringify(settings)); // Deep copy
        this.name = name;
        this.timestamp = new Date();
    }

    public getSettings(): Record<string, any> {
        return JSON.parse(JSON.stringify(this.settings)); // Return deep copy
    }

    public getName(): string {
        return this.name;
    }

    public getTimestamp(): Date {
        return this.timestamp;
    }
}

class ConfigurationManager {
    private settings: Record<string, any> = {
        theme: 'light',
        language: 'en',
        autoSave: true,
        fontSize: 14,
        notifications: {
            email: true,
            push: false,
            sms: false
        },
        advanced: {
            debugMode: false,
            logLevel: 'info'
        }
    };

    public setSetting(key: string, value: any): void {
        const keys = key.split('.');
        let current = this.settings;

        for (let i = 0; i < keys.length - 1; i++) {
            if (!(keys[i] in current)) {
                current[keys[i]] = {};
            }
            current = current[keys[i]];
        }

        current[keys[keys.length - 1]] = value;
        console.log(`Setting updated: ${key} = ${JSON.stringify(value)}`);
    }

    public getSetting(key: string): any {
        const keys = key.split('.');
        let current = this.settings;

        for (const k of keys) {
            if (!(k in current)) {
                return undefined;
            }
            current = current[k];
        }

        return current;
    }

    public save(name: string = 'auto'): ConfigMemento {
        return new ConfigSnapshot(this.settings, name);
    }

    public restore(memento: ConfigMemento): void {
        this.settings = memento.getSettings();
        console.log(`Configuration restored from: ${memento.getName()}`);
    }

    public showSettings(): void {
        console.log('Current Configuration:');
        console.log(JSON.stringify(this.settings, null, 2));
    }
}

class ConfigHistory {
    private snapshots: ConfigMemento[] = [];
    private config: ConfigurationManager;

    constructor(config: ConfigurationManager) {
        this.config = config;
    }

    public backup(name: string = 'auto'): void {
        this.snapshots.push(this.config.save(name));
        console.log(`📸 Configuration backed up as: ${name}`);
    }

    public restore(index: number): boolean {
        if (index >= 0 && index < this.snapshots.length) {
            this.config.restore(this.snapshots[index]);
            return true;
        }
        console.log(`❌ Snapshot ${index} not found`);
        return false;
    }

    public listSnapshots(): void {
        console.log('\n📸 Configuration Snapshots:');
        this.snapshots.forEach((snapshot, index) => {
            console.log(`  ${index}: ${snapshot.getName()} (${snapshot.getTimestamp().toLocaleString()})`);
        });
    }
}

// Test Configuration Manager
const config = new ConfigurationManager();
const configHistory = new ConfigHistory(config);

console.log('--- Initial Configuration ---');
config.showSettings();
configHistory.backup('initial');

console.log('\n--- Updating Settings ---');
config.setSetting('theme', 'dark');
config.setSetting('fontSize', 16);
config.setSetting('notifications.push', true);
configHistory.backup('dark_theme');

config.setSetting('advanced.debugMode', true);
config.setSetting('language', 'es');
configHistory.backup('debug_enabled');

console.log('\n--- Current Configuration ---');
config.showSettings();

console.log('\n--- Restoring Previous Configuration ---');
configHistory.listSnapshots();
configHistory.restore(1); // Restore dark_theme
config.showSettings();
