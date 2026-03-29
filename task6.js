const fs = require('fs');

// 1. Внутрішній стан (Flyweight). Зберігає те, що дублюється.
class ElementContext {
    constructor(tagName, displayType, closingType) {
        this.tagName = tagName;
        this.displayType = displayType;
        this.closingType = closingType;
    }
}

// 2. Фабрика легковаговиків. Кешує об'єкти, щоб не створювати однакові.
class FlyweightFactory {
    static contexts = {};

    static getContext(tagName, displayType, closingType) {
        const key = `${tagName}-${displayType}-${closingType}`;
        if (!this.contexts[key]) {
            this.contexts[key] = new ElementContext(tagName, displayType, closingType);
        }
        return this.contexts[key];
    }
}

// 3. Базові класи вузлів
class LightNode {
    get outerHTML() { return ''; }
}

class LightTextNode extends LightNode {
    constructor(text) {
        super();
        this.text = text;
    }
    get outerHTML() { return this.text; }
}

// 4. Оновлений елемент, який використовує Легковаговик
class LightElementNode extends LightNode {
    constructor(tagName, displayType, closingType, cssClasses = []) {
        super();
        // Замість зберігання тегів в кожному об'єкті, беремо посилання з фабрики
        this.context = FlyweightFactory.getContext(tagName, displayType, closingType);
        this.cssClasses = cssClasses;
        this.children = [];
    }

    addChild(node) {
        this.children.push(node);
    }

    get outerHTML() {
        const classes = this.cssClasses.length ? ` class="${this.cssClasses.join(' ')}"` : '';
        const inner = this.children.map(c => c.outerHTML).join('');
        if (this.context.closingType === 'single') {
            return `<${this.context.tagName}${classes}/>`;
        }
        return `<${this.context.tagName}${classes}>\n${inner}\n</${this.context.tagName}>`;
    }
}

// =====================================
// Головний метод програми (Демонстрація)
// =====================================
console.log("--- Завдання 6: Легковаговик (Flyweight) ---");

// Читаємо файл
const text = fs.readFileSync('book.txt', 'utf-8');
const originalLines = text.split(/\r?\n/).filter(line => line.length > 0);

// Штучно збільшуємо книгу до 100 000 рядків, щоб заміряти пам'ять
const bookLines = [];
for (let i = 0; i < 10000; i++) {
    bookLines.push(...originalLines);
}

const root = new LightElementNode('div', 'block', 'pair');

// Парсимо рядки за правилами з завдання
bookLines.forEach((line, index) => {
    let node;

    if (index === 0) {
        node = new LightElementNode('h1', 'block', 'pair');
    } else if (line.length < 20) {
        node = new LightElementNode('h2', 'block', 'pair');
    } else if (line.startsWith(' ')) {
        node = new LightElementNode('blockquote', 'block', 'pair');
    } else {
        node = new LightElementNode('p', 'block', 'pair');
    }

    node.addChild(new LightTextNode(line));
    root.addChild(node);
});

// Виводимо результати
console.log(`\nКнига успішно згенерована!`);
console.log(`Кількість рядків у книзі: ${root.children.length}`);

// Рахуємо пам'ять
const memoryUsed = process.memoryUsage().heapUsed / 1024 / 1024;
console.log(`Використано пам'яті: ${Math.round(memoryUsed * 100) / 100} MB`);

// Ключова фішка Легковаговика
const uniqueTagsCount = Object.keys(FlyweightFactory.contexts).length;
console.log(`Створено УНІКАЛЬНИХ об'єктів тегів у пам'яті (Flyweights): ${uniqueTagsCount}`);
console.log(`(Замість ${root.children.length} дублікатів ми зберігаємо лише ${uniqueTagsCount} спільних об'єкти)`);