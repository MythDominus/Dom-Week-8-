let sound1;
let sound2;
let sound3; 

function preload() {
    sound1 = loadSound('assets/196255__lolamadeus__snoring-cat.wav')
    sound2 = loadSound('assets/412016__skymary__cat-purring-and-meow.wav')
    sound3 = loadSound('assets/529605__chalicewell__katzenmix.wav')
}

function setup() {
    createCanvas(400, 400);
}

function draw() {
    background(255);
}

function keyPressed() {
    if (keyCode === 65) { //a
        print('Works')
        sound2.stop()
        sound3.stop()
        sound1.play()
    }
    if (keyCode === 83) { //s
        print('Works')
        sound1.stop()
        sound3.stop()
        sound2.play()
    }
    if (keyCode === 68) { //d
        print('Works')
        sound2.stop()
        sound1.stop()
        sound3.play()
    }
}

