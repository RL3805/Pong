const canvas = document.getElementById("GameCanvas");
const ctx = canvas.getContext("2d");


const paddleWidth = 16;
const paddleHeight = 90;
const paddleSpeed = 6;

let player1Score = 0;
let player2Score = 0;


const leftPaddle = {
    x: 20, 
    y: (canvas.height - paddleHeight)/2,
    w: paddleWidth,
    h: paddleHeight,
};
const rightPaddle = {
    x: canvas.width - 20 - paddleWidth, 
    y: (canvas.height - paddleHeight)/2,
    w: paddleWidth,
    h: paddleHeight,
};
const ball = {
    x: canvas.width/2,
    y: canvas.height/2,
    r: 8, 
    vx: 7,
    vy: 5
};


const keys = {};

document.addEventListener("keydown", (event) => {
    keys[event.key] = true;
});
document.addEventListener("keyup", (event) => {
    keys[event.key] = false;
});


function isColliding(ball, paddle) {
    return (
        ball.x - ball.r < paddle.x + paddle.w &&
        ball.x + ball.r > paddle.x &&
        ball.y - ball.r < paddle.y + paddle.h &&
        ball.y + ball.r > paddle.y
    );
}


function update(){
    if(keys["w"]){
        leftPaddle.y -=paddleSpeed;
    }
    if(keys["s"]){
        leftPaddle.y +=paddleSpeed;
    }

    if(keys["ArrowUp"]){
        rightPaddle.y -=paddleSpeed;
    }
    if(keys["ArrowDown"]){
        rightPaddle.y +=paddleSpeed;
    }

    if (leftPaddle.y < 0) {
        leftPaddle.y = 0;
    }
    if (leftPaddle.y + leftPaddle.h > canvas.height) {
        leftPaddle.y = canvas.height - leftPaddle.h;
    }

    if (rightPaddle.y < 0) {
        rightPaddle.y = 0;
    }
    if (rightPaddle.y + rightPaddle.h > canvas.height) {
        rightPaddle.y = canvas.height - rightPaddle.h;
    }

    ball.x += ball.vx;
    ball.y += ball.vy;
    if(ball.y -ball.r <= 0 || ball.y + ball.r >= canvas.height){
        ball.vy *= -1;
    }
    if(ball.x - ball.r <= leftPaddle.x + leftPaddle.width &&
        ball.y >= leftPaddle.y &&
        ball.y <= leftPaddle.height
    ){
        ball.vx*=-1;
    }
    if(ball.x - ball.r >= rightPaddle.x + rightPaddle.width &&
        ball.y >= rightPaddle.y &&
        ball.y <= rightPaddle.height
    ){
        ball.vx*=-1;
    }

    if(isColliding(ball, leftPaddle)){
        ball.vx *= -1;
        ball.x = leftPaddle.x + leftPaddle.w + ball.r;
    }
    if(isColliding(ball, rightPaddle)){
        ball.vx *= -1;
        ball.x = rightPaddle.x - ball.r;
    }

    if(ball.x<0){
        player2Score++;
        updateScore();
        resetBall();
    }
    if(ball.x > canvas.width){
        player1Score++;
        updateScore();
        resetBall();
    }
}


function updateScore(){
    document.getElementById("p1Score").textContent = player1Score;
    document.getElementById("p2Score").textContent = player2Score;
}

function resetBall(){
    ball.x = canvas.width/2;
    ball.y = canvas.height/2

    ball.vx *= -1;
}

function clear(){
    ctx.clearRect(0,0,canvas.width, canvas.height);
}

function drawPaddle(p){
    ctx.fillStyle = "#004e5dff";
    ctx.fillRect(p.x, p.y, p.w, p.h);
}
function drawBall(b){
    ctx.beginPath();
    ctx.fillStyle = "#8d143cff";
    ctx.arc(b.x, b.y, b.r, 0, Math.PI*2);
    ctx.fill();
}

function render(){
    clear();

    ctx.strokeStyle = "#000000ff";
    ctx.setLineDash([7, 10]);
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.stroke();
    ctx.setLineDash([]);

    drawPaddle(leftPaddle);
    drawPaddle(rightPaddle);
    drawBall(ball);
}
function gameLoop() {
    update();
    render();
    requestAnimationFrame(gameLoop);
}
gameLoop();
//Milestone #1 Complete: Created paddle objects and ball object, implemented render function//
//Milestone #2 Complete: added keyboard listeners, paddle movement based on input, created main animation loop, the paddles don't leave the canvas//