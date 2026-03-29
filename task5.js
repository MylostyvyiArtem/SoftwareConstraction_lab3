// Базовий клас для всіх вузлів
class LightNode {
    get outerHTML() { return ''; }
    get innerHTML() { return ''; }
}

// "Листок" дерева: містить тільки текст
class LightTextNode extends LightNode {
    constructor(text) {
        super();
        this.text = text;
    }

    get outerHTML() { return this.text; }
    get innerHTML() { return this.text; }
}

// "Гілка" дерева: HTML-елемент, що може містити інші вузли
class LightElementNode extends LightNode {
    constructor(tagName, displayType, closingType, cssClasses = []) {
        super();
        this.tagName = tagName;
        this.displayType = displayType; // 'block' або 'inline'
        this.closingType = closingType; // 'single' (наприклад <img/>) або 'pair' (наприклад <div></div>)
        this.cssClasses = cssClasses;
        this.children = [];
    }

    // Метод для додавання дочірніх елементів (тексту або інших тегів)
    addChild(node) {
        this.children.push(node);
    }

    get childrenCount() {
        return this.children.length;
    }

    // Збираємо HTML всіх дітей докупи
    get innerHTML() {
        return this.children.map(child => child.outerHTML).join('');
    }

    // Збираємо сам тег + його вміст (innerHTML)
    get outerHTML() {
        // Формуємо рядок з класами, якщо вони є
        const classes = this.cssClasses.length ? ` class="${this.cssClasses.join(' ')}"` : '';

        // Якщо тег одинарний (наприклад <br/>)
        if (this.closingType === 'single') {
            return `<${this.tagName}${classes}/>`;
        }

        // Якщо тег парний (наприклад <ul>...</ul>)
        return `<${this.tagName}${classes}>\n  ${this.innerHTML}\n</${this.tagName}>`;
    }
}

// =====================================
// Головний метод програми (Демонстрація)
// =====================================
console.log("--- Завдання 5: Патерн Компонувальник (Composite) ---");

// Створюємо батьківський елемент - список <ul>
const ul = new LightElementNode('ul', 'block', 'pair', ['list', 'list-dark']);

// Створюємо два елементи списку <li>
const li1 = new LightElementNode('li', 'block', 'pair');
const li2 = new LightElementNode('li', 'block', 'pair');

// Додаємо текст (листочки) всередину <li>
li1.addChild(new LightTextNode('Перший пункт списку'));
li2.addChild(new LightTextNode('Другий пункт списку'));

// Додаємо <li> всередину <ul>
ul.addChild(li1);
ul.addChild(li2);

// Виводимо результат у консоль
console.log("\nЗгенерований HTML:");
console.log(ul.outerHTML);