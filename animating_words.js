let font;
let points;

function preload(){
  font = loadFont("GravitasOne-Regular.ttf")
  
}

function setup() {
  createCanvas(500, 500);
  points = font.textToPoints("LUCIA",50,400,100, {sampleFactor : 0.2});
}

function draw() {
  background(220);
  for (let i=0; i<points.length; i=i+1){
    circle(points[i].x, points[i].y, 10);
    
  }
}