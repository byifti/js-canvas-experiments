const screen = document.getElementById("screen");
const ctx = screen.getContext("2d");
const rectHeight = 100;
const rectWidth = 100;
const x = 0;
const y = 0;
const centerX = (screen.width - rectWidth) / 2;
const centerY = (screen.height - rectHeight) / 2; // Formula to center square / rectangle. The cords systems center the top-left corner

let angle = 0;
let step = 0.05;

function animate()
{
   ctx.clearRect(0, 0, screen.width, screen.height);
   
   ctx.save();

   ctx.translate(centerX, centerY);
   ctx.rotate(angle);
   
   ctx.fillStyle = "rgb(131, 19, 19)"; // back face
   ctx.fillRect(x,y,rectWidth,rectHeight);

   ctx.restore(); // Cordnate system becomes normal again. 0,0 becomes original origin not translated origin

   angle += step;
   requestAnimationFrame(animate)
}

animate();