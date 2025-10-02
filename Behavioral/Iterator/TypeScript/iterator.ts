/**
 * Iterator Pattern
 *
 * Cung cấp một cách để truy cập tuần tự các phần tử của một đối tượng tập hợp
 * mà không cần expose internal representation của nó.
 */

// Iterator interface
interface Iterator<T> {
    next(): IteratorResult<T>;
    hasNext(): boolean;
    current(): T | null;
    reset(): void;
}

interface IteratorResult<T> {
    value: T | null;
    done: boolean;
}

// Iterable interface
interface Iterable<T> {
    createIterator(): Iterator<T>;
}

// Concrete Iterator for Array-like collections
class ArrayIterator<T> implements Iterator<T> {
    private collection: T[];
    private position: number = 0;

    constructor(collection: T[]) {
        this.collection = collection;
    }

    public next(): IteratorResult<T> {
        if (this.hasNext()) {
            const value = this.collection[this.position];
            this.position++;
            return { value, done: false };
        }
        return { value: null, done: true };
    }

    public hasNext(): boolean {
        return this.position < this.collection.length;
    }

    public current(): T | null {
        if (this.position > 0 && this.position <= this.collection.length) {
            return this.collection[this.position - 1];
        }
        return null;
    }

    public reset(): void {
        this.position = 0;
    }
}

// Concrete Collection
class BookCollection implements Iterable<string> {
    private books: string[] = [];

    public addBook(book: string): void {
        this.books.push(book);
        console.log(`Added book: "${book}"`);
    }

    public removeBook(book: string): boolean {
        const index = this.books.indexOf(book);
        if (index > -1) {
            this.books.splice(index, 1);
            console.log(`Removed book: "${book}"`);
            return true;
        }
        return false;
    }

    public createIterator(): Iterator<string> {
        return new ArrayIterator(this.books);
    }

    public getBooks(): string[] {
        return [...this.books]; // Return copy
    }

    public size(): number {
        return this.books.length;
    }
}

// Usage Example
console.log('=== Iterator Pattern Demo ===\n');

const library = new BookCollection();
library.addBook('Design Patterns');
library.addBook('Clean Code');
library.addBook('Refactoring');
library.addBook('The Pragmatic Programmer');

console.log('\n--- Iterating through books ---');
const iterator = library.createIterator();

while (iterator.hasNext()) {
    const result = iterator.next();
    console.log(`Book: ${result.value}`);
}

console.log('\n--- Resetting and iterating again ---');
iterator.reset();
let count = 0;
while (iterator.hasNext() && count < 2) {
    const result = iterator.next();
    console.log(`Limited iteration: ${result.value}`);
    count++;
}

// Tree Iterator Example
console.log('\n=== Tree Iterator Example ===\n');

class TreeNode<T> {
    public value: T;
    public children: TreeNode<T>[] = [];

    constructor(value: T) {
        this.value = value;
    }

    public addChild(child: TreeNode<T>): void {
        this.children.push(child);
    }
}

// Depth-First Iterator
class DepthFirstIterator<T> implements Iterator<T> {
    private stack: TreeNode<T>[] = [];
    private originalRoot: TreeNode<T>;

    constructor(root: TreeNode<T>) {
        this.originalRoot = root;
        this.stack.push(root);
    }

    public next(): IteratorResult<T> {
        if (this.hasNext()) {
            const node = this.stack.pop()!;

            // Add children to stack in reverse order for correct traversal
            for (let i = node.children.length - 1; i >= 0; i--) {
                this.stack.push(node.children[i]);
            }

            return { value: node.value, done: false };
        }
        return { value: null, done: true };
    }

    public hasNext(): boolean {
        return this.stack.length > 0;
    }

    public current(): T | null {
        return this.stack.length > 0 ? this.stack[this.stack.length - 1].value : null;
    }

    public reset(): void {
        this.stack = [this.originalRoot];
    }
}

// Breadth-First Iterator
class BreadthFirstIterator<T> implements Iterator<T> {
    private queue: TreeNode<T>[] = [];
    private originalRoot: TreeNode<T>;

    constructor(root: TreeNode<T>) {
        this.originalRoot = root;
        this.queue.push(root);
    }

    public next(): IteratorResult<T> {
        if (this.hasNext()) {
            const node = this.queue.shift()!;

            // Add children to queue
            for (const child of node.children) {
                this.queue.push(child);
            }

            return { value: node.value, done: false };
        }
        return { value: null, done: true };
    }

    public hasNext(): boolean {
        return this.queue.length > 0;
    }

    public current(): T | null {
        return this.queue.length > 0 ? this.queue[0].value : null;
    }

    public reset(): void {
        this.queue = [this.originalRoot];
    }
}

class Tree<T> implements Iterable<T> {
    private root: TreeNode<T> | null = null;

    constructor(rootValue?: T) {
        if (rootValue !== undefined) {
            this.root = new TreeNode(rootValue);
        }
    }

    public setRoot(value: T): TreeNode<T> {
        this.root = new TreeNode(value);
        return this.root;
    }

    public getRoot(): TreeNode<T> | null {
        return this.root;
    }

    public createIterator(type: 'depth' | 'breadth' = 'depth'): Iterator<T> {
        if (!this.root) {
            throw new Error('Cannot create iterator for empty tree');
        }

        if (type === 'depth') {
            return new DepthFirstIterator(this.root);
        } else {
            return new BreadthFirstIterator(this.root);
        }
    }
}

// Test Tree Iterator
const tree = new Tree<string>();
const root = tree.setRoot('CEO');
const cto = new TreeNode('CTO');
const cfo = new TreeNode('CFO');
const cmo = new TreeNode('CMO');

root.addChild(cto);
root.addChild(cfo);
root.addChild(cmo);

// Add team members
const devManager = new TreeNode('Dev Manager');
const designer = new TreeNode('Designer');
cto.addChild(devManager);
cto.addChild(designer);

const accountant = new TreeNode('Accountant');
const analyst = new TreeNode('Analyst');
cfo.addChild(accountant);
cfo.addChild(analyst);

console.log('--- Depth-First Traversal ---');
const depthIterator = tree.createIterator('depth');
while (depthIterator.hasNext()) {
    const result = depthIterator.next();
    console.log(result.value);
}

console.log('\n--- Breadth-First Traversal ---');
const breadthIterator = tree.createIterator('breadth');
while (breadthIterator.hasNext()) {
    const result = breadthIterator.next();
    console.log(result.value);
}

// Range Iterator Example
console.log('\n=== Range Iterator Example ===\n');

class RangeIterator implements Iterator<number> {
    private current: number;
    private end: number;
    private step: number;
    private start: number;

    constructor(start: number, end: number, step: number = 1) {
        this.start = start;
        this.current = start;
        this.end = end;
        this.step = step;
    }

    public next(): IteratorResult<number> {
        if (this.hasNext()) {
            const value = this.current;
            this.current += this.step;
            return { value, done: false };
        }
        return { value: null, done: true };
    }

    public hasNext(): boolean {
        return this.step > 0 ? this.current < this.end : this.current > this.end;
    }

    public current(): number | null {
        return this.current <= this.end ? this.current : null;
    }

    public reset(): void {
        this.current = this.start;
    }
}

class Range implements Iterable<number> {
    private start: number;
    private end: number;
    private step: number;

    constructor(start: number, end: number, step: number = 1) {
        this.start = start;
        this.end = end;
        this.step = step;
    }

    public createIterator(): Iterator<number> {
        return new RangeIterator(this.start, this.end, this.step);
    }
}

// Test Range Iterator
console.log('Range 1-10:');
const range1 = new Range(1, 11);
const rangeIterator1 = range1.createIterator();
while (rangeIterator1.hasNext()) {
    const result = rangeIterator1.next();
    process.stdout.write(`${result.value} `);
}

console.log('\n\nRange 0-20 step 2:');
const range2 = new Range(0, 21, 2);
const rangeIterator2 = range2.createIterator();
while (rangeIterator2.hasNext()) {
    const result = rangeIterator2.next();
    process.stdout.write(`${result.value} `);
}

console.log('\n\nRange 10-1 step -1:');
const range3 = new Range(10, 0, -1);
const rangeIterator3 = range3.createIterator();
while (rangeIterator3.hasNext()) {
    const result = rangeIterator3.next();
    process.stdout.write(`${result.value} `);
}

console.log('\n');

// Filtered Iterator Example
console.log('\n=== Filtered Iterator Example ===\n');

class FilteredIterator<T> implements Iterator<T> {
    private baseIterator: Iterator<T>;
    private predicate: (item: T) => boolean;
    private currentItem: T | null = null;
    private hasCurrentItem: boolean = false;

    constructor(baseIterator: Iterator<T>, predicate: (item: T) => boolean) {
        this.baseIterator = baseIterator;
        this.predicate = predicate;
        this.findNext();
    }

    private findNext(): void {
        this.hasCurrentItem = false;
        while (this.baseIterator.hasNext()) {
            const result = this.baseIterator.next();
            if (result.value !== null && this.predicate(result.value)) {
                this.currentItem = result.value;
                this.hasCurrentItem = true;
                break;
            }
        }
    }

    public next(): IteratorResult<T> {
        if (this.hasNext()) {
            const value = this.currentItem;
            this.findNext();
            return { value, done: false };
        }
        return { value: null, done: true };
    }

    public hasNext(): boolean {
        return this.hasCurrentItem;
    }

    public current(): T | null {
        return this.hasCurrentItem ? this.currentItem : null;
    }

    public reset(): void {
        this.baseIterator.reset();
        this.findNext();
    }
}

// Test Filtered Iterator
const numbers = new Range(1, 21);
const numbersIterator = numbers.createIterator();
const evenIterator = new FilteredIterator(numbersIterator, (n: number) => n % 2 === 0);

console.log('Even numbers from 1-20:');
while (evenIterator.hasNext()) {
    const result = evenIterator.next();
    process.stdout.write(`${result.value} `);
}

console.log('\n');

// Playlist Iterator Example
console.log('\n=== Playlist Iterator Example ===\n');

interface Song {
    title: string;
    artist: string;
    duration: number; // in seconds
}

enum PlayMode {
    NORMAL = 'normal',
    SHUFFLE = 'shuffle',
    REPEAT = 'repeat'
}

class PlaylistIterator implements Iterator<Song> {
    private playlist: Song[];
    private position: number = 0;
    private mode: PlayMode;
    private shuffleOrder: number[] = [];
    private originalPlaylist: Song[];

    constructor(playlist: Song[], mode: PlayMode = PlayMode.NORMAL) {
        this.originalPlaylist = [...playlist];
        this.playlist = [...playlist];
        this.mode = mode;

        if (mode === PlayMode.SHUFFLE) {
            this.createShuffleOrder();
        }
    }

    private createShuffleOrder(): void {
        this.shuffleOrder = Array.from({ length: this.playlist.length }, (_, i) => i);

        // Fisher-Yates shuffle
        for (let i = this.shuffleOrder.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.shuffleOrder[i], this.shuffleOrder[j]] = [this.shuffleOrder[j], this.shuffleOrder[i]];
        }
    }

    public next(): IteratorResult<Song> {
        if (this.hasNext()) {
            let index: number;

            if (this.mode === PlayMode.SHUFFLE) {
                index = this.shuffleOrder[this.position];
            } else {
                index = this.position;
            }

            const song = this.playlist[index];
            this.position++;

            // Handle repeat mode
            if (this.mode === PlayMode.REPEAT && this.position >= this.playlist.length) {
                this.position = 0;
            }

            return { value: song, done: false };
        }
        return { value: null, done: true };
    }

    public hasNext(): boolean {
        if (this.mode === PlayMode.REPEAT) {
            return this.playlist.length > 0; // Always has next in repeat mode
        }
        return this.position < this.playlist.length;
    }

    public current(): Song | null {
        if (this.position > 0 && this.position <= this.playlist.length) {
            let index: number;

            if (this.mode === PlayMode.SHUFFLE) {
                index = this.shuffleOrder[this.position - 1];
            } else {
                index = this.position - 1;
            }

            return this.playlist[index];
        }
        return null;
    }

    public reset(): void {
        this.position = 0;
        if (this.mode === PlayMode.SHUFFLE) {
            this.createShuffleOrder();
        }
    }

    public setMode(mode: PlayMode): void {
        this.mode = mode;
        this.reset();
    }
}

class Playlist implements Iterable<Song> {
    private songs: Song[] = [];
    private name: string;

    constructor(name: string) {
        this.name = name;
    }

    public addSong(song: Song): void {
        this.songs.push(song);
        console.log(`Added "${song.title}" by ${song.artist} to ${this.name}`);
    }

    public removeSong(title: string): boolean {
        const index = this.songs.findIndex(song => song.title === title);
        if (index > -1) {
            const removed = this.songs.splice(index, 1)[0];
            console.log(`Removed "${removed.title}" from ${this.name}`);
            return true;
        }
        return false;
    }

    public createIterator(mode: PlayMode = PlayMode.NORMAL): Iterator<Song> {
        return new PlaylistIterator(this.songs, mode);
    }

    public getName(): string {
        return this.name;
    }

    public size(): number {
        return this.songs.length;
    }
}

// Test Playlist Iterator
const myPlaylist = new Playlist('My Favorites');

myPlaylist.addSong({ title: 'Bohemian Rhapsody', artist: 'Queen', duration: 355 });
myPlaylist.addSong({ title: 'Stairway to Heaven', artist: 'Led Zeppelin', duration: 482 });
myPlaylist.addSong({ title: 'Hotel California', artist: 'Eagles', duration: 391 });
myPlaylist.addSong({ title: 'Sweet Child O\' Mine', artist: 'Guns N\' Roses', duration: 356 });
myPlaylist.addSong({ title: 'Imagine', artist: 'John Lennon', duration: 183 });

console.log('\n--- Normal Playback ---');
const normalIterator = myPlaylist.createIterator(PlayMode.NORMAL);
let songCount = 0;
while (normalIterator.hasNext() && songCount < 3) {
    const result = normalIterator.next();
    if (result.value) {
        console.log(`♪ Now playing: "${result.value.title}" by ${result.value.artist}`);
    }
    songCount++;
}

console.log('\n--- Shuffle Mode ---');
const shuffleIterator = myPlaylist.createIterator(PlayMode.SHUFFLE);
songCount = 0;
while (shuffleIterator.hasNext() && songCount < 3) {
    const result = shuffleIterator.next();
    if (result.value) {
        console.log(`🔀 Now playing: "${result.value.title}" by ${result.value.artist}`);
    }
    songCount++;
}

// Composite Iterator Example
console.log('\n=== Composite Iterator Example ===\n');

class CompositeIterator<T> implements Iterator<T> {
    private iterators: Iterator<T>[] = [];
    private currentIteratorIndex: number = 0;

    constructor(iterators: Iterator<T>[]) {
        this.iterators = [...iterators];
    }

    public next(): IteratorResult<T> {
        if (this.hasNext()) {
            const currentIterator = this.iterators[this.currentIteratorIndex];

            if (currentIterator.hasNext()) {
                return currentIterator.next();
            } else {
                this.currentIteratorIndex++;
                return this.next(); // Recursive call to get next from next iterator
            }
        }
        return { value: null, done: true };
    }

    public hasNext(): boolean {
        while (this.currentIteratorIndex < this.iterators.length) {
            if (this.iterators[this.currentIteratorIndex].hasNext()) {
                return true;
            }
            this.currentIteratorIndex++;
        }
        return false;
    }

    public current(): T | null {
        if (this.currentIteratorIndex < this.iterators.length) {
            return this.iterators[this.currentIteratorIndex].current();
        }
        return null;
    }

    public reset(): void {
        this.currentIteratorIndex = 0;
        for (const iterator of this.iterators) {
            iterator.reset();
        }
    }
}

// Test Composite Iterator
console.log('Combining multiple ranges:');
const range1To5 = new Range(1, 6);
const range10To15 = new Range(10, 16);
const range20To25 = new Range(20, 26);

const compositeIterator = new CompositeIterator([
    range1To5.createIterator(),
    range10To15.createIterator(),
    range20To25.createIterator()
]);

const results: number[] = [];
while (compositeIterator.hasNext()) {
    const result = compositeIterator.next();
    if (result.value !== null) {
        results.push(result.value);
    }
}

console.log('Combined ranges:', results.join(', '));

// ES6 Symbol.iterator compatibility
console.log('\n=== ES6 Iterator Compatibility ===\n');

class ES6CompatibleCollection<T> implements Iterable<T> {
    private items: T[] = [];

    public add(item: T): void {
        this.items.push(item);
    }

    public createIterator(): Iterator<T> {
        return new ArrayIterator(this.items);
    }

    // ES6 Symbol.iterator support
    public *[Symbol.iterator](): IterableIterator<T> {
        for (const item of this.items) {
            yield item;
        }
    }
}

// Test ES6 compatibility
const es6Collection = new ES6CompatibleCollection<string>();
es6Collection.add('First');
es6Collection.add('Second');
es6Collection.add('Third');

console.log('Using for...of loop (ES6 Symbol.iterator):');
for (const item of es6Collection) {
    console.log(`- ${item}`);
}

console.log('\nUsing custom iterator:');
const customIterator = es6Collection.createIterator();
while (customIterator.hasNext()) {
    const result = customIterator.next();
    console.log(`- ${result.value}`);
}
