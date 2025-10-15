let x, y, d, r, g, b, xDir, yDir, speed, colorAdjust, angle;

function setup() {
  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);
  x = width/2;
  y = height/2;
  d = 70;

  xDir = 3;
  yDir = 3;
  speed = 2;
  r = 242;
  g = 155;
  b = 90;

  angle = 3;
  aSpeed = 5;

}

function draw() {
background(99, 105, 157, 10);

d = sinMap(10, 150);
yDir = random(-5,5);

r = sinMap(10,255);
g = random(0,255);
b = random(0,255);

//noStroke();

display(random(10,255),random(10,255),random(10,255));
keepInCanvas();
upDate(0.5);

}


//---------------------------------------------------------

function display(cR, cG, cB){

  fill(cR,cG,cB);
  circle(x,y,d);
  fill(cR+30,cG+50,cB+10);
  circle(x+20,y,d);


}

function keepInCanvas(){
  if((x > width)||(x < 0))
{
  xDir = -xDir;
}
if((y > height)||(y < 0))
{
  yDir = -yDir;
}

}

function upDate(s){
  x += xDir*s;
  y += yDir*s;

}

function sinMap(start2,stop2){
  let myMap;

  myMap = map(sin(angle),-1,1,start2,stop2);
  

  return myMap;
}