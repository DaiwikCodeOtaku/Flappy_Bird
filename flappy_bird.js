let board;
let board_height = 640;
let board_width = 360;
let context;

let gameStarted = false; // The game starts in a paused state, waiting for the user
let gameOver = false; // Flag to track if the game has ended
let score = 0;

let bird_Height = 24;
let bird_Width = 34;

let bird_X = board_width / 8;
let bird_Y = board_height / 2;

let bird = {
    x : bird_X,
    y : bird_Y,
    height : bird_Height,
    width : bird_Width,
}

    // setTimeout was spamming irregularly, so I switched to requestAnimationFrame for smoother and more consistent updates
    let frameCount = 0; // Tracks total game frames passed
    let spawnInterval = 90; // Spawn a pipe roughly every 90 frames (~1.5 seconds at 60 FPS)
    let lastTime = window.performance.now();
    const fps = 60;
    const fpsInterval = 1000 / fps;

//Pipe 
pipe_Array = [];
let pipe_Width = 64;
let pipe_Height = 512;
let pipe_X = board_width;
let pipe_Y = 0;

//Physics
let gravity = 0.3;
let velocity_X = -2;
let velocity_Y = 0;

let topPipeImg;
let bottomPipeImg;
let birdImg;
window.onload = function() {
    board = document.getElementById('board');
    board.height = board_height;
    board.width = board_width;
    context = board.getContext("2d");

   //context.fillStyle = "yellow";
   //context.fillRect(bird.x,bird.y, bird.width, bird.height);
   // draw bird 

    birdImg = new Image();
    birdImg.src = "./flappybird.png";
    birdImg.onload = function() {
    context.drawImage(birdImg, bird.x, bird.y, bird.width, bird.height);
    }


    topPipeImg = new Image();
    topPipeImg.src = "./toppipe.png";

    bottomPipeImg = new Image();
    bottomPipeImg.src = "./bottompipe.png";

    
    requestAnimationFrame(update);
    document.addEventListener("pointerdown", moveBird);
    document.addEventListener("keydown", moveBird); // Now listening for keyboard presses!
}   

function update(currentTime) {
    requestAnimationFrame(update);

    // Timing Gate to fix the high-refresh rate / device monitor speed issues
    let elapsed = currentTime - lastTime;
    if (elapsed < fpsInterval) return;
    lastTime = currentTime - (elapsed % fpsInterval);

    // To clear the board for the next frame
    context.clearRect(0, 0, board.width, board.height);

    // --- GAME OVER STATE GRAPHICS ---
    if (gameOver) {
        // Draw Pipes statically where they were when you crashed
        for(let i = 0; i < pipe_Array.length; i++) {
            let pipe = pipe_Array[i];
            context.drawImage(pipe.img, pipe.x, pipe.y, pipe.width, pipe.height);
        }
        
        // Draw Bird resting on the ground/crash site
        context.drawImage(birdImg, bird.x, bird.y, bird.width, bird.height);

        // Draw Game Over Screen overlay
        context.fillStyle = "rgba(0, 0, 0, 0.4)"; // Slight dim background
        context.fillRect(0, 0, board_width, board_height);

        context.fillStyle = "white";
        context.font = "bold 30px sans-serif";
        context.textAlign = "center";
        context.fillText("GAME OVER", board_width / 2, board_height / 2 - 20);
        
        context.font = "20px sans-serif";
        context.fillText(`Score: ${score}`, board_width / 2, board_height / 2 + 20);
        
        context.font = "14px sans-serif";
        context.fillStyle = "#ddd";
        context.fillText("Tap or Press Space to Restart", board_width / 2, board_height / 2 + 60);
        return; 
    }

    if(gameStarted) {
    frameCount++;
    if (frameCount >= spawnInterval) {
        placePipes();
        frameCount = 0; // Reset counter for the next pipe
    }
 }
    

    // Our bird
    if (gameStarted) {
        velocity_Y += gravity;  // Normal game physics
        bird.y = Math.max(0, Math.min(board_height - bird.height, bird.y + velocity_Y)); // Keep bird within vertical bounds 
    } else {
        // OPTIONAL: Make the bird hover gently up and down while waiting
        bird.y = (board_height / 2) + Math.sin(currentTime / 200) * 5;
    } 
    context.drawImage(birdImg, bird.x, bird.y, bird.width, bird.height);
    
    // Pipes
    for(let i = 0; i < pipe_Array.length; i++) {
        let pipe = pipe_Array[i];
        pipe.x += velocity_X;
        context.drawImage(pipe.img, pipe.x, pipe.y, pipe.width, pipe.height);

        // --- SCORE TRACKING LOGIC ---
        // Since we add two pipes at once (top & bottom), we only score on the top pipe
        if (!pipe.passed && bird.x > pipe.x + pipe.width) {
            if (pipe.img === topPipeImg) { 
                score++;
            }
            pipe.passed = true;
        }

        if(detectCollision(bird, pipe)) {
            gameOver = true;
            return; // Exit the update functi   on to stop further processing
        }
  }
    pipe_Array = pipe_Array.filter(pipe => pipe.x + pipe.width > 0);

    // Draw Score real-time HUD (Head-Up Display)
    context.fillStyle = "white";
    context.font = "bold 40px sans-serif";
    context.textAlign = "left";
    context.fillText(score, 20, 50);
}

function placePipes() {

   // Shift the pipe up by a base amount, then vary it randomly
    let randomPipeY = pipe_Y - pipe_Height / 4 - Math.floor(Math.random() * (pipe_Height / 2)); // Random Y for top pipe
    let openingSpace = board_height / 4; // Space between top and bottom pipes
    let toppipe = {
        img : topPipeImg,
        x : pipe_X,
        y : randomPipeY,
        width : pipe_Width,
        height : pipe_Height,
        passed : false,
    }
    pipe_Array.push(toppipe);
    let bottompipe = {
        img : bottomPipeImg,
        x : pipe_X,
        y : randomPipeY + pipe_Height + openingSpace, // Position bottom pipe below the top pipe with a gap
        width : pipe_Width,
        height : pipe_Height,
        passed : false,
    }
    pipe_Array.push(bottompipe);
    
}

function moveBird(e) {
    if(e.type === "pointerdown" || e.code === "Space") {  
        if (e.code === "Space") {
            e.preventDefault(); // Stop webpage scrolling layout shifts
        }

       if (gameOver) {
            resetGame();
            return;
        }

        if (!gameStarted) {
            gameStarted = true;
            velocity_Y = 0; 
        }

        velocity_Y = -6; 
    }   
    
}

function resetGame() {
    bird.y = bird_Y;
    velocity_Y = 0;
    pipe_Array = [];
    frameCount = 0;
    score = 0;
    gameOver = false;
    gameStarted = false; // Returns back to floating ready state smoothly
}

function detectCollision(a,b) {
    return a.x < b.x + b.width &&
           a.x + a.width > b.x &&
           a.y < b.y + b.height &&
           a.y + a.height > b.y;
}
