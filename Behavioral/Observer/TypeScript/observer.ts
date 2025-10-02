/**
 * Observer Pattern
 *
 * Định nghĩa một phụ thuộc một-nhiều giữa các đối tượng sao cho khi một đối tượng
 * thay đổi trạng thái, tất cả các đối tượng phụ thuộc của nó được thông báo và
 * cập nhật tự động.
 */

// Observer interface
interface Observer {
    update(subject: Subject): void;
}

// Subject interface
interface Subject {
    attach(observer: Observer): void;
    detach(observer: Observer): void;
    notify(): void;
}

// Concrete Subject
class WeatherStation implements Subject {
    private temperature: number = 0;
    private humidity: number = 0;
    private pressure: number = 0;
    private observers: Observer[] = [];

    public attach(observer: Observer): void {
        const isExist = this.observers.includes(observer);
        if (isExist) {
            console.log('Observer has been attached already.');
            return;
        }

        console.log('Attached an observer.');
        this.observers.push(observer);
    }

    public detach(observer: Observer): void {
        const observerIndex = this.observers.indexOf(observer);
        if (observerIndex === -1) {
            console.log('Nonexistent observer.');
            return;
        }

        this.observers.splice(observerIndex, 1);
        console.log('Detached an observer.');
    }

    public notify(): void {
        console.log('Notifying observers...');
        for (const observer of this.observers) {
            observer.update(this);
        }
    }

    public setMeasurements(temperature: number, humidity: number, pressure: number): void {
        console.log(`\nWeather Station: Setting new measurements...`);
        this.temperature = temperature;
        this.humidity = humidity;
        this.pressure = pressure;
        this.notify();
    }

    public getTemperature(): number {
        return this.temperature;
    }

    public getHumidity(): number {
        return this.humidity;
    }

    public getPressure(): number {
        return this.pressure;
    }
}

// Concrete Observers
class CurrentConditionsDisplay implements Observer {
    private temperature: number = 0;
    private humidity: number = 0;

    public update(subject: Subject): void {
        if (subject instanceof WeatherStation) {
            this.temperature = subject.getTemperature();
            this.humidity = subject.getHumidity();
            this.display();
        }
    }

    public display(): void {
        console.log(`Current conditions: ${this.temperature}°C and ${this.humidity}% humidity`);
    }
}

class StatisticsDisplay implements Observer {
    private temperatures: number[] = [];

    public update(subject: Subject): void {
        if (subject instanceof WeatherStation) {
            this.temperatures.push(subject.getTemperature());
            this.display();
        }
    }

    public display(): void {
        const avg = this.temperatures.reduce((a, b) => a + b, 0) / this.temperatures.length;
        const max = Math.max(...this.temperatures);
        const min = Math.min(...this.temperatures);

        console.log(`Statistics: Avg/Max/Min temperature = ${avg.toFixed(1)}°C/${max}°C/${min}°C`);
    }
}

class ForecastDisplay implements Observer {
    private currentPressure: number = 29.92;
    private lastPressure: number = 0;

    public update(subject: Subject): void {
        if (subject instanceof WeatherStation) {
            this.lastPressure = this.currentPressure;
            this.currentPressure = subject.getPressure();
            this.display();
        }
    }

    public display(): void {
        let forecast = '';
        if (this.currentPressure > this.lastPressure) {
            forecast = 'Improving weather on the way!';
        } else if (this.currentPressure === this.lastPressure) {
            forecast = 'More of the same';
        } else {
            forecast = 'Watch out for cooler, rainy weather';
        }

        console.log(`Forecast: ${forecast}`);
    }
}

// Usage Example
console.log('=== Observer Pattern Demo ===\n');

const weatherStation = new WeatherStation();

const currentDisplay = new CurrentConditionsDisplay();
const statisticsDisplay = new StatisticsDisplay();
const forecastDisplay = new ForecastDisplay();

// Subscribe observers
weatherStation.attach(currentDisplay);
weatherStation.attach(statisticsDisplay);
weatherStation.attach(forecastDisplay);

// Simulate weather updates
weatherStation.setMeasurements(25, 65, 30.4);
weatherStation.setMeasurements(27, 70, 29.2);
weatherStation.setMeasurements(22, 90, 29.2);

console.log('\nRemoving statistics display...');
weatherStation.detach(statisticsDisplay);

weatherStation.setMeasurements(20, 80, 28.1);

// Real-world example: Event System
console.log('\n=== Event System Example ===\n');

// Event types
type EventType = 'USER_LOGIN' | 'USER_LOGOUT' | 'ORDER_PLACED' | 'PAYMENT_PROCESSED';

interface EventData {
    userId?: string;
    orderId?: string;
    amount?: number;
    timestamp: Date;
}

interface EventObserver {
    handleEvent(eventType: EventType, data: EventData): void;
}

class EventManager {
    private observers: Map<EventType, EventObserver[]> = new Map();

    public subscribe(eventType: EventType, observer: EventObserver): void {
        if (!this.observers.has(eventType)) {
            this.observers.set(eventType, []);
        }

        this.observers.get(eventType)!.push(observer);
        console.log(`Observer subscribed to ${eventType} event`);
    }

    public unsubscribe(eventType: EventType, observer: EventObserver): void {
        if (!this.observers.has(eventType)) {
            return;
        }

        const observers = this.observers.get(eventType)!;
        const index = observers.indexOf(observer);
        if (index > -1) {
            observers.splice(index, 1);
            console.log(`Observer unsubscribed from ${eventType} event`);
        }
    }

    public notify(eventType: EventType, data: EventData): void {
        if (!this.observers.has(eventType)) {
            return;
        }

        console.log(`\nNotifying observers of ${eventType} event...`);
        const observers = this.observers.get(eventType)!;
        for (const observer of observers) {
            observer.handleEvent(eventType, data);
        }
    }
}

// Concrete Event Observers
class Logger implements EventObserver {
    public handleEvent(eventType: EventType, data: EventData): void {
        console.log(`[LOG] ${new Date().toISOString()}: ${eventType} - ${JSON.stringify(data)}`);
    }
}

class EmailNotifier implements EventObserver {
    public handleEvent(eventType: EventType, data: EventData): void {
        switch (eventType) {
            case 'USER_LOGIN':
                console.log(`[EMAIL] Welcome back! Login detected for user ${data.userId}`);
                break;
            case 'ORDER_PLACED':
                console.log(`[EMAIL] Order confirmation sent for order ${data.orderId}`);
                break;
            case 'PAYMENT_PROCESSED':
                console.log(`[EMAIL] Payment receipt sent for amount $${data.amount}`);
                break;
        }
    }
}

class AnalyticsTracker implements EventObserver {
    private eventCounts: Map<EventType, number> = new Map();

    public handleEvent(eventType: EventType, data: EventData): void {
        const count = this.eventCounts.get(eventType) || 0;
        this.eventCounts.set(eventType, count + 1);

        console.log(`[ANALYTICS] Tracked ${eventType}. Total count: ${count + 1}`);
    }

    public getStats(): void {
        console.log('\n[ANALYTICS] Event Statistics:');
        for (const [eventType, count] of this.eventCounts.entries()) {
            console.log(`  ${eventType}: ${count} events`);
        }
    }
}

class SecurityMonitor implements EventObserver {
    private suspiciousLogins: Map<string, number> = new Map();

    public handleEvent(eventType: EventType, data: EventData): void {
        if (eventType === 'USER_LOGIN' && data.userId) {
            const count = this.suspiciousLogins.get(data.userId) || 0;
            this.suspiciousLogins.set(data.userId, count + 1);

            if (count + 1 > 3) {
                console.log(`[SECURITY] ALERT: Multiple logins detected for user ${data.userId}`);
            } else {
                console.log(`[SECURITY] Login monitored for user ${data.userId}`);
            }
        }
    }
}

// Test event system
const eventManager = new EventManager();

const logger = new Logger();
const emailNotifier = new EmailNotifier();
const analyticsTracker = new AnalyticsTracker();
const securityMonitor = new SecurityMonitor();

// Subscribe observers to different events
eventManager.subscribe('USER_LOGIN', logger);
eventManager.subscribe('USER_LOGIN', emailNotifier);
eventManager.subscribe('USER_LOGIN', analyticsTracker);
eventManager.subscribe('USER_LOGIN', securityMonitor);

eventManager.subscribe('ORDER_PLACED', logger);
eventManager.subscribe('ORDER_PLACED', emailNotifier);
eventManager.subscribe('ORDER_PLACED', analyticsTracker);

eventManager.subscribe('PAYMENT_PROCESSED', logger);
eventManager.subscribe('PAYMENT_PROCESSED', emailNotifier);
eventManager.subscribe('PAYMENT_PROCESSED', analyticsTracker);

// Simulate events
eventManager.notify('USER_LOGIN', {
    userId: 'user123',
    timestamp: new Date()
});

eventManager.notify('ORDER_PLACED', {
    userId: 'user123',
    orderId: 'order456',
    timestamp: new Date()
});

eventManager.notify('PAYMENT_PROCESSED', {
    userId: 'user123',
    orderId: 'order456',
    amount: 99.99,
    timestamp: new Date()
});

// Test multiple logins for security monitoring
eventManager.notify('USER_LOGIN', {
    userId: 'user456',
    timestamp: new Date()
});

eventManager.notify('USER_LOGIN', {
    userId: 'user456',
    timestamp: new Date()
});

eventManager.notify('USER_LOGIN', {
    userId: 'user456',
    timestamp: new Date()
});

eventManager.notify('USER_LOGIN', {
    userId: 'user456',
    timestamp: new Date()
});

// Show analytics
analyticsTracker.getStats();

// Push vs Pull Model example
console.log('\n=== Push vs Pull Model Example ===\n');

// Pull Model - Observer pulls data from subject
interface PullObserver {
    update(): void;
}

class NewsAgency {
    private news: string = '';
    private observers: PullObserver[] = [];

    public addObserver(observer: PullObserver): void {
        this.observers.push(observer);
    }

    public removeObserver(observer: PullObserver): void {
        const index = this.observers.indexOf(observer);
        if (index > -1) {
            this.observers.splice(index, 1);
        }
    }

    public setNews(news: string): void {
        this.news = news;
        this.notifyObservers();
    }

    public getNews(): string {
        return this.news;
    }

    private notifyObservers(): void {
        for (const observer of this.observers) {
            observer.update();
        }
    }
}

class NewsChannel implements PullObserver {
    private newsAgency: NewsAgency;
    private channelName: string;

    constructor(newsAgency: NewsAgency, channelName: string) {
        this.newsAgency = newsAgency;
        this.channelName = channelName;
    }

    public update(): void {
        const news = this.newsAgency.getNews(); // Pull data
        console.log(`${this.channelName} broadcasting: ${news}`);
    }
}

// Test pull model
const newsAgency = new NewsAgency();
const cnn = new NewsChannel(newsAgency, 'CNN');
const bbc = new NewsChannel(newsAgency, 'BBC');

newsAgency.addObserver(cnn);
newsAgency.addObserver(bbc);

newsAgency.setNews('Breaking: New TypeScript version released!');
newsAgency.setNews('Tech: Observer pattern implementation completed');
