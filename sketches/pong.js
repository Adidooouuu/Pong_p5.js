let leftPaddle;
let rightPaddle;

function setup() {
    createCanvas(600, 400);

    leftPaddle = new Paddle(10, "z", "s");
    rightPaddle = new Paddle(580, "o", "l");
}

function draw() {
    background(0);

    leftPaddle.update();
    rightPaddle.update();

    leftPaddle.show();
    rightPaddle.show();
}

class Paddle {
    constructor(x, keyUp, keyDown) {
        this.x = x;
        this.keyUp = keyUp.toLowerCase();
        this.keyDown = keyDown.toLowerCase();

        this.paddleWidth = 10;
        this.paddleHeight = 50;
        this.paddleVerticalAlignment = (height / 2) - (this.paddleHeight / 2);
        this.stepMoved = 5;

        this.keyUpCode = this.getKeyCode(this.keyUp);
        this.keyDownCode = this.getKeyCode(this.keyDown);
    }

    getKeyCode(key) {
        const codes = {
            'z': 90,  // Z keyCode
            's': 83,  // S keyCode  
            'o': 79,  // O keyCode
            'l': 76   // L keyCode
        };
        return codes[key.toLowerCase()];
    }

    update() {
        if (keyIsDown(this.keyUpCode)) this.paddleVerticalAlignment -= this.stepMoved;
        if (keyIsDown(this.keyDownCode)) this.paddleVerticalAlignment += this.stepMoved;

        this.paddleVerticalAlignment = constrain(this.paddleVerticalAlignment, 10, height - (this.paddleHeight + 10));
    }

    show() {
        noStroke();
        fill(255, 255, 255);

        rect(
            this.x,
            this.paddleVerticalAlignment,
            this.paddleWidth,
            this.paddleHeight
        );
    }
}