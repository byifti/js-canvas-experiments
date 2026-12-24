const screen = document.getElementById("screen");
const ctx = screen.getContext("2d");
const rectHeight = 100;
const rectWidth = 100;
const x = 0;
const y = 0;
const xDepth = 25;
const yDepth = 20;
const centerX = (screen.width - rectWidth) / 2;
const centerY = (screen.height - rectHeight) / 2; // Formula to center square / rectangle. The cords systems center the top-left corner

let step = 0.03;
let angle = 0;


function animate()
{
   ctx.clearRect(0, 0, screen.width, screen.height);

   ctx.save();

   ctx.translate(centerX, centerY);
   ctx.rotate(angle); 
   // Then draw the cube
   ctx.fillStyle = "rgb(77, 10, 10)" // back face
   ctx.fillRect(x,y,rectWidth,rectHeight);
   ctx.lineWidth = 1;
   ctx.stroke();


   ctx.fillStyle = "rgb(131, 19, 19)"; // front face
   ctx.fillRect(x+xDepth,y+yDepth,rectWidth,rectHeight);
   ctx.lineWidth = 1;
   ctx.stroke();


   ctx.beginPath(); // Upper face
   ctx.moveTo(x,y);
   ctx.lineTo(x+rectWidth, y);
   ctx.lineTo(x+rectWidth+xDepth,y+yDepth);
   ctx.lineTo(x+xDepth,y+yDepth);
   ctx.closePath();
   ctx.fillStyle = "rgb(170, 49, 49)";
   ctx.fill();
   ctx.lineWidth = 1;
   ctx.stroke();


   ctx.beginPath(); // Left face
   ctx.moveTo(x,y);
   ctx.lineTo(x,y+rectHeight);
   ctx.lineTo(x+xDepth,y+rectHeight+yDepth)
   ctx.lineTo(x+xDepth,y+yDepth);
   ctx.closePath();
   ctx.fillStyle = "rgb(131, 19, 19)"
   ctx.fill()
   ctx.lineWidth = 1;
   ctx.stroke();
   
   ctx.restore();
   angle += step;
   requestAnimationFrame(animate)
}

animate()