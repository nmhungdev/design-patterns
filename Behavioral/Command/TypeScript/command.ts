/**
 * Command Pattern
 *
 * Chuyển đổi yêu cầu thành một đối tượng độc lập chứa tất cả thông tin về yêu cầu.
 * Điều này cho phép bạn tham số hóa các phương thức với các yêu cầu khác nhau,
 * xếp hàng đợi hoặc ghi log các yêu cầu, và hỗ trợ các hoạt động có thể hoàn tác.
 */

// Command interface
interface Command {
    execute(): void;
    undo(): void;
}

// Receiver - đối tượng thực hiện công việc thực tế
class Light {
    private isOn: boolean = false;

    public turnOn(): void {
        this.isOn = true;
        console.log('Light is ON');
    }

    public turnOff(): void {
        this.isOn = false;
        console.log('Light is OFF');
    }

    public getStatus(): string {
        return this.isOn ? 'ON' : 'OFF';
    }
}

class Fan {
    private speed: number = 0;

    public turnOn(): void {
        this.speed = 3;
        console.log('Fan is ON at speed 3');
    }

    public turnOff(): void {
        this.speed = 0;
        console.log('Fan is OFF');
    }

    public setSpeed(speed: number): void {
        this.speed = speed;
        console.log(`Fan speed set to ${speed}`);
    }

    public getSpeed(): number {
        return this.speed;
    }
}

// Concrete Commands
class LightOnCommand implements Command {
    private light: Light;

    constructor(light: Light) {
        this.light = light;
    }

    public execute(): void {
        this.light.turnOn();
    }

    public undo(): void {
        this.light.turnOff();
    }
}

class LightOffCommand implements Command {
    private light: Light;

    constructor(light: Light) {
        this.light = light;
    }

    public execute(): void {
        this.light.turnOff();
    }

    public undo(): void {
        this.light.turnOn();
    }
}

class FanOnCommand implements Command {
    private fan: Fan;

    constructor(fan: Fan) {
        this.fan = fan;
    }

    public execute(): void {
        this.fan.turnOn();
    }

    public undo(): void {
        this.fan.turnOff();
    }
}

class FanOffCommand implements Command {
    private fan: Fan;

    constructor(fan: Fan) {
        this.fan = fan;
    }

    public execute(): void {
        this.fan.turnOff();
    }

    public undo(): void {
        this.fan.turnOn();
    }
}

// Null Object Pattern - No operation command
class NoCommand implements Command {
    public execute(): void {
        // Do nothing
    }

    public undo(): void {
        // Do nothing
    }
}

// Invoker - Remote Control
class RemoteControl {
    private onCommands: Command[] = [];
    private offCommands: Command[] = [];
    private undoCommand: Command;

    constructor() {
        const noCommand = new NoCommand();

        for (let i = 0; i < 7; i++) {
            this.onCommands[i] = noCommand;
            this.offCommands[i] = noCommand;
        }

        this.undoCommand = noCommand;
    }

    public setCommand(slot: number, onCommand: Command, offCommand: Command): void {
        this.onCommands[slot] = onCommand;
        this.offCommands[slot] = offCommand;
    }

    public onButtonPressed(slot: number): void {
        this.onCommands[slot].execute();
        this.undoCommand = this.onCommands[slot];
    }

    public offButtonPressed(slot: number): void {
        this.offCommands[slot].execute();
        this.undoCommand = this.offCommands[slot];
    }

    public undoButtonPressed(): void {
        this.undoCommand.undo();
    }

    public toString(): string {
        let result = '\n------ Remote Control ------\n';
        for (let i = 0; i < this.onCommands.length; i++) {
            result += `[slot ${i}] ${this.onCommands[i].constructor.name}    ${this.offCommands[i].constructor.name}\n`;
        }
        return result;
    }
}

// Macro Command - Composite Command
class MacroCommand implements Command {
    private commands: Command[];

    constructor(commands: Command[]) {
        this.commands = commands;
    }

    public execute(): void {
        console.log('Executing macro command...');
        for (const command of this.commands) {
            command.execute();
        }
    }

    public undo(): void {
        console.log('Undoing macro command...');
        // Undo in reverse order
        for (let i = this.commands.length - 1; i >= 0; i--) {
            this.commands[i].undo();
        }
    }
}

// Usage Example
console.log('=== Command Pattern Demo ===\n');

// Create devices (receivers)
const livingRoomLight = new Light();
const bedroomLight = new Light();
const ceilingFan = new Fan();

// Create commands
const livingRoomLightOn = new LightOnCommand(livingRoomLight);
const livingRoomLightOff = new LightOffCommand(livingRoomLight);
const bedroomLightOn = new LightOnCommand(bedroomLight);
const bedroomLightOff = new LightOffCommand(bedroomLight);
const ceilingFanOn = new FanOnCommand(ceilingFan);
const ceilingFanOff = new FanOffCommand(ceilingFan);

// Setup remote control
const remote = new RemoteControl();
remote.setCommand(0, livingRoomLightOn, livingRoomLightOff);
remote.setCommand(1, bedroomLightOn, bedroomLightOff);
remote.setCommand(2, ceilingFanOn, ceilingFanOff);

console.log(remote.toString());

// Test remote control
console.log('Testing remote control:');
remote.onButtonPressed(0);   // Living room light on
remote.offButtonPressed(0);  // Living room light off
remote.onButtonPressed(1);   // Bedroom light on
remote.onButtonPressed(2);   // Ceiling fan on

console.log('\nTesting undo:');
remote.undoButtonPressed();  // Undo ceiling fan on

console.log('\nTesting macro command:');
// Create a "Party Mode" macro command
const partyModeCommands = [
    livingRoomLightOn,
    bedroomLightOn,
    ceilingFanOn
];

const partyModeOn = new MacroCommand(partyModeCommands);
partyModeOn.execute();

console.log('\nUndoing party mode:');
partyModeOn.undo();

// Real-world example: Text Editor with Undo/Redo
console.log('\n=== Text Editor Example ===\n');

class TextEditor {
    private content: string = '';

    public write(text: string): void {
        this.content += text;
    }

    public delete(length: number): void {
        this.content = this.content.slice(0, -length);
    }

    public getContent(): string {
        return this.content;
    }

    public setContent(content: string): void {
        this.content = content;
    }
}

class WriteCommand implements Command {
    private editor: TextEditor;
    private text: string;

    constructor(editor: TextEditor, text: string) {
        this.editor = editor;
        this.text = text;
    }

    public execute(): void {
        this.editor.write(this.text);
    }

    public undo(): void {
        this.editor.delete(this.text.length);
    }
}

class DeleteCommand implements Command {
    private editor: TextEditor;
    private deletedText: string = '';
    private length: number;

    constructor(editor: TextEditor, length: number) {
        this.editor = editor;
        this.length = length;
    }

    public execute(): void {
        const content = this.editor.getContent();
        this.deletedText = content.slice(-this.length);
        this.editor.delete(this.length);
    }

    public undo(): void {
        this.editor.write(this.deletedText);
    }
}

class EditorInvoker {
    private history: Command[] = [];
    private currentPosition: number = -1;

    public executeCommand(command: Command): void {
        // Remove commands after current position (for redo functionality)
        this.history = this.history.slice(0, this.currentPosition + 1);

        command.execute();
        this.history.push(command);
        this.currentPosition++;
    }

    public undo(): boolean {
        if (this.currentPosition >= 0) {
            const command = this.history[this.currentPosition];
            command.undo();
            this.currentPosition--;
            return true;
        }
        return false;
    }

    public redo(): boolean {
        if (this.currentPosition < this.history.length - 1) {
            this.currentPosition++;
            const command = this.history[this.currentPosition];
            command.execute();
            return true;
        }
        return false;
    }
}

// Test text editor
const editor = new TextEditor();
const editorInvoker = new EditorInvoker();

console.log('Initial content:', `"${editor.getContent()}"`);

// Execute commands
editorInvoker.executeCommand(new WriteCommand(editor, 'Hello '));
console.log('After writing "Hello ":', `"${editor.getContent()}"`);

editorInvoker.executeCommand(new WriteCommand(editor, 'World'));
console.log('After writing "World":', `"${editor.getContent()}"`);

editorInvoker.executeCommand(new WriteCommand(editor, '!'));
console.log('After writing "!":', `"${editor.getContent()}"`);

// Undo operations
console.log('\nUndo operations:');
editorInvoker.undo();
console.log('After undo:', `"${editor.getContent()}"`);

editorInvoker.undo();
console.log('After undo:', `"${editor.getContent()}"`);

// Redo operations
console.log('\nRedo operations:');
editorInvoker.redo();
console.log('After redo:', `"${editor.getContent()}"`);

editorInvoker.redo();
console.log('After redo:', `"${editor.getContent()}"`);
