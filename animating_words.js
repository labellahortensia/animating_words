let font;
let points;
let txt = "LUCIA";
let xTxt = 50;
let yTxt = 400;
let fontSize = 100;

function preload(){
  font = loadFont("Roboto-Regular.ttf")
  
}

function setup() {
  createCanvas(500, 500);
  xTxt = width/2;
  yTxt = height/2;
  computePoints(0.2);
  
}

function draw() {
  background(220);
  for (let i=0; i<points.length; i=i+1){
    circle(points[i].x, points[i].y, 10);
    
  }
}

function computePoints(factor){
    points = font.textToPoints(txt,xTxt,yTxt, fontSize, {sampleFactor : factor});
    let bounds = font.textBounds(txt,xTxt,yTxt,fontSize);
for (let i=0; i<points.length; i=i+1){
    let p = points[i];
    p.x = p.x - (bounds.x-xTxt+bounds.w/2);
    p.y = p.y + bounds.h/2;
    }
}