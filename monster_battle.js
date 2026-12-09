class Character {
  constructor(name, health, attackPower) {
    this.name = name;
    this._health = health;
    this.attackPower = attackPower;
  }

  get health() {
    return this._health;
  }

  attack(target) {
    console.log(`${this.name} атакує ${target.name} і наносить ${this.attackPower} шкоди.`);
    target.takeDamage(this.attackPower);
  }

  takeDamage(amount) {
    this._health -= amount;

    if (this._health < 0) {
      this._health = 0;
    }
  }

  showStatus() {
    console.log(`${this.name}: ${this.health} HP, сила атаки: ${this.attackPower}`);
  }

  isAlive() {
    return this.health > 0;
  }
}

class Player extends Character {
  constructor(name) {
    super(name, 100, 20);
    this.inventory = ["меч", "щит", "зілля здоров'я"];
  }
}

class Monster extends Character {
  constructor(name) {
    super(name, 80, 15);
  }
}

const player = new Player("Герой");
const monster = new Monster("Монстр");

console.log("===== БИТВА З МОNСТРОМ =====");
console.log(`Інвентар гравця: ${player.inventory.join(", ")}`);
player.showStatus();
monster.showStatus();
console.log("");

let round = 1;

while (player.isAlive() && monster.isAlive()) {
  console.log(`--- Раунд ${round} ---`);

  player.attack(monster);
  monster.showStatus();

  if (monster.isAlive()) {
    monster.attack(player);
    player.showStatus();
  }

  console.log("");
  round++;
}

if (player.isAlive()) {
  console.log("Перемога! Герой переміг монстра.");
} else {
  console.log("Поразка! Монстр переміг героя.");
}
