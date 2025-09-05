function setup() {
  createCanvas(windowWidth, windowHeight);
  background(0,0,255);
  frameRate(5)
}

function draw() {
  d= random(10,500); //rango de portes, del 10-100 10-50 igual se ve atractivo y menos epileptico
  noStroke(102, 155, 188); //stroke(102, 155, 188); le da grosor y color a la funcion se ve boni
  fill(255,d); //(blanco o negro,nivel de transparencia)
   ellipse(mouseX,mouseY,d,d);
}