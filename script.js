function Player(name) {
    this.name = name;
    this.lvl = 1;
    this.point = 0;
}

Player.prototype.gainXP = function (xp) {
    this.player +=xp;

    if(this.points >= 10) {
        this.lvl++;
        this.points -= 10;
    }

    console.log(this.describe());
}

player.prototype.describe = function () {
    return '${this.name} is level ${this.lvl} with ${this.points} experience points';
}

const player1 = new Player('Jacob')
const player2 = new Player('Jeremy')
const player3 = new Player('Justin')

player1.gainXp(7);
player2.gainXp(4);
player3.gainXp(6);
player1.gainXp(3);
player2.gainXp(6);
player3.gainXp(4);