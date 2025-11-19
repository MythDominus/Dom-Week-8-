let osc;

function setup() {
    createCanvas(600, 600) 
    osc = new p5.SinOsc();
}

function draw() {
    background(254);
    rectMode(CENTER);
    noStroke()
    fill(100, 0, 150);
    square(60, height / 2, 100);
    square(170, height / 2, 100);
    square(280, height / 2, 100);
    square(390, height / 2, 100);
    square(500, height / 2, 100);
}

function mousePressed() {
    if (mouseY >= (height / 2) - 50 && mouseY <= (height / 2) + 50){
        if (mouseX >= 10 && mouseX <= 110) {
            print('First Osc Clicked');

            osc.freq(100);
            osc.start();
        }
        if (mouseX >= 120 && mouseX <= 220) {
            print('Second Osc Clicked');

            osc.freq(200);
            osc.start();
        }
        if (mouseX >= 230 && mouseX <= 330) {
            print('Third Osc Clicked');

            osc.freq(200);
            osc.start();
        }
        if (mouseX >= 340 && mouseX <= 440) {
            print('Fourth Osc Clicked');

            osc.freq(300);
            osc.start();
        }
        if (mouseX >= 450 && mouseX <= 550) {
            print('Fifth Osc Clicked');

            osc.freq(400);
            osc.start();
        }
    }

}