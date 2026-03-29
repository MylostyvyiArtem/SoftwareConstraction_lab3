class Logger {
    Log(message) {
        console.log(`\x1b[32m[LOG]: ${message}\x1b[0m`);
    }
    Error(message) {
        console.log(`\x1b[31m[ERROR]: ${message}\x1b[0m`);
    }
    Warn(message) {
        console.log(`\x1b[33m[WARN]: ${message}\x1b[0m`);
    }
}

class FileWriter {
    constructor(fileName) {
        this.fileName = fileName;
    }
    Write(text) {
        console.log(`[Запис у файл ${this.fileName}]: ${text}`);
    }
    WriteLine(text) {
        console.log(`[Запис у файл ${this.fileName}]: ${text}`);
    }
}

class FileLoggerAdapter {
    constructor(fileWriter) {
        this.fileWriter = fileWriter;
    }
    Log(message) {
        this.fileWriter.WriteLine(`[LOG]: ${message}`);
    }
    Error(message) {
        this.fileWriter.WriteLine(`[ERROR]: ${message}`);
    }
    Warn(message) {
        this.fileWriter.WriteLine(`[WARN]: ${message}`);
    }
}

// Перевірка
const fileWriter = new FileWriter('log.txt');
const logger = new FileLoggerAdapter(fileWriter);

logger.Log("Система запущена");
logger.Warn("Використання пам'яті високе");
logger.Error("Збій підключення");