    class Hero {
        getAttackPower() {
            return 0;
        }
        getMana() {
            return 0;
        }
        getHealth() {
            return 0;
        }
        getLevel() {
            return 0;
        }
        printStats() {
            console.log(`Level: ${this.getLevel()}`);
            console.log(`Attack Power: ${this.getAttackPower()}`);
            console.log(`Mana: ${this.getMana()}`);
            console.log(`Health: ${this.getHealth()}`);
            console.log('-------------------------');
        }
    }

    class Warrior extends Hero {
        getAttackPower() {
            return 10;
        }
        getMana() {
            return 0;
        }
        getHealth() {
            return 100;
        }
        getLevel() {
            return 1;
        }
    }
    class Mage extends Hero {
        getAttackPower() {
            return 5;
        }
        getMana() {
            return 100;
        }
        getHealth() {
            return 50;
        }
        getLevel() {
            return 1;
        }
    }
    class Paladin extends Hero {
        getAttackPower() {
            return 7;
        }
        getMana() {
            return 50;
        }
        getHealth() {
            return 80;
        }
        getLevel() {
            return 1;
        }
    }

    // Декоратори
    class InventoryDecorator extends Hero {
        constructor(hero) {
            super();
            this.hero = hero;
        }
        getLevel() {
            return this.hero.getLevel();
        }
        getAttackPower() {
            return this.hero.getAttackPower();
        }
        getMana() {
            return this.hero.getMana();
        }
        getHealth() {
            return this.hero.getHealth();
        }
    }
    class Sword extends InventoryDecorator {
        getAttackPower() {
            return super.getAttackPower() + 5;
        }
    }
    class Shield extends InventoryDecorator {
        getHealth() {
            return super.getHealth() + 20;
        }
    }
    class MagicAmulet extends InventoryDecorator {
        getMana() {
            return super.getMana() + 30;
        }
    }

    let warrior = new Warrior();
    console.log("--- Голий Воїн ---");
    warrior.printStats(); // Атака: 10, Здоров'я: 100

    warrior = new Sword(warrior);
    console.log("--- Воїн з Мечем ---");
    warrior.printStats(); // Атака: 15, Здоров'я: 100

    warrior = new Shield(warrior);
    console.log("--- Воїн з Мечем та Щитом ---");
    warrior.printStats(); // Атака: 15, Здоров'я: 120