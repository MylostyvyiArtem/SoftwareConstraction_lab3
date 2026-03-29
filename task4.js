const fs = require('fs');

class SmartTextReader {
    read(filePath) {
        const text = fs.readFileSync(filePath, 'utf-8');
        return text.split('\n').map(line => line.split(''));
    }
}

class SmartTextChecker {
    constructor(reader) {
        this.reader = reader;
    }

    read(filePath) {
        console.log(`[Log] Відкриття файлу: ${filePath}`);

        const result = this.reader.read(filePath);
        console.log(`[Log] Файл успішно прочитано.`);

        const lines = result.length;
        const chars = result.reduce((sum, line) => sum + line.length, 0);

        console.log(`[Log] Загалом рядків: ${lines}, символів: ${chars}`);
        console.log(`[Log] Закриття файлу: ${filePath}`);

        return result;
    }
}

class SmartTextReaderLocker {
    constructor(reader, regex) {
        this.reader = reader;
        this.regex = regex;
    }

    read(filePath) {
        if (this.regex.test(filePath)) {
            console.log(`Access denied! (Доступ до ${filePath} заборонено)`);
            return null;
        }
        return this.reader.read(filePath);
    }
}

console.log("--- Завдання 4: Патерн Проксі (Proxy) ---");

const reader = new SmartTextReader();
const checker = new SmartTextChecker(reader);

const locker = new SmartTextReaderLocker(checker, /\.secret$/);

console.log("\n--- Спроба 1: Читання звичайного файлу ---");
const data = locker.read('test.txt');

// Для наочності виведемо перший рядок (як масив символів)
if (data) {
    console.log("Результат (перший рядок масиву):", data[0]);
}

console.log("\n--- Спроба 2: Читання захищеного файлу ---");
locker.read('passwords.secret');