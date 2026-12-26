const screen = document.getElementById("screen");
const ctx = screen.getContext("2d");

let r1 = 1; // Circle's radius
let r2 = 3; // Offset from y
let aX = 35 * Math.PI/180; // x-rotation matrix's angle
let bZ = 0 * Math.PI/180; // z-rotation matrix's angle. We'll change values of these two to give Z and X axis rotation to whole torus
let k2 = 20;
let k1 = Math.min(screen.width, screen.height) * k2 * 3 / (8 * (r1 + r2)); // changed from 8*(r1+r2) to 10

let thetaStep = 2.5 * Math.PI/180;
let phiStep = 2.5 * Math.PI/180;

const cellSize = 10;
const gridRow = Math.floor(screen.height / cellSize); // More row = more height // This is my canvas' height translated from px scale to grid scale 
const gridColumn = Math.floor(screen.width / cellSize) // More column = more wdith // This is my canvas' width translated from px scale to grid scale 
const arraySize = gridRow * gridColumn;
const depth = new Array(arraySize).fill(0);
const glyphs = new Array(arraySize).fill(" ");
const brightness = [".", ",", "-", "~", ":", ";", "=", "!", "*", "#", "$", "@"];


// const screenCenterX = (screen.width - rectWidth) / 2;
// const screenCenterY = (screen.height - rectHeight) / 2;

function animateDonut()
{

   ctx.clearRect(0, 0, screen.width, screen.height);
   depth.fill(0);
   glyphs.fill(" ");
   
   ctx.save();

   for(let theta=0; theta<=2*Math.PI; theta+=thetaStep) // Loop to create circle on XY plane
   {

      let sinA = Math.sin(aX);
      let cosA = Math.cos(aX);

      let sinB = Math.sin(bZ);
      let cosB = Math.cos(bZ);

      let sinTheta = Math.sin(theta);
      let cosTheta = Math.cos(theta);

      let circleX = r2 + r1*cosTheta;
      let circleY = r1 * sinTheta; // These two calculate the circle's cords of the torus

      
      for(let phi = 0; phi<=2*Math.PI; phi+=phiStep) // Loop to create the torus around Y axis
      {
         let cosPhi = Math.cos(phi);
         let sinPhi = Math.sin(phi);

         let torusX = circleX * (cosB*cosPhi + sinA*sinB*sinPhi) - circleY*cosA*sinB;
         let torusY = circleX * (cosPhi*sinB - cosB*sinA*sinPhi) + circleY*cosA*cosB;
         let torusZ = cosA * circleX * sinPhi + circleY * sinA; // These are the X, Y, Z cords of a point of Torus' rotation.
         //  By changing angles we can get every point (or basis) of the torus' rotation.
         //  Sweep theta and phi from 0 to 2pi to make the torus. Change A, B value to rotate the torus in X and Z axis. 
         // These 3 are the main cords that I need to draw
         let inverseZ = 1 / (k2+torusZ);

         function projectedCords(x, y, z)
         {
            let projectedX = (k1*x) * inverseZ;
            let projectedY = (k1*y) * inverseZ;
            return [projectedX, projectedY];
         };

         let [projectedX, projectedY] = projectedCords(torusX, torusY, torusZ);

         function translateGridPositions(canvasXcords, canvasYcords)
         {
            const gridX = Math.floor((canvasXcords + screen.width / 2) / cellSize);
            const gridY = Math.floor((canvasYcords + screen.height / 2) / cellSize);
            return [gridX, gridY]
         }

         let [projectedGridX, projectedGridY] = translateGridPositions(projectedX, projectedY);

         // calculate luminance
         let luminance = cosPhi*cosTheta*sinB - cosA*cosTheta*sinPhi - sinA*sinTheta + cosB*(cosA*sinTheta - cosTheta*sinA*sinPhi);

         if (projectedGridX < 0 || projectedGridX >= gridColumn || projectedGridY < 0 || projectedGridY >= gridRow) // Checks if the projected grid is out of the screen/canvas
         {
            continue;
         }

         let index = projectedGridX + gridColumn * projectedGridY; // Turns grid's position (x,y) into a one dimensional cell number 

         if(inverseZ>depth[index])
         {
            depth[index] = inverseZ;

            const normalized = Math.max(0, luminance) / 1.42;
            const maxIndex = brightness.length - 1;
            const brightnessIndex = Math.min(maxIndex, Math.floor(normalized*maxIndex));
            
            glyphs[index] = brightness[brightnessIndex];

         }

      }
      
   }

   renderDonut()

   ctx.restore();

   aX += 2 * Math.PI / 180;
   bZ += 2 * Math.PI / 180;

   requestAnimationFrame(animateDonut);
};

animateDonut();

function renderDonut()
{
   ctx.font = `${cellSize}px monospace`;
   ctx.textBaseline = "top";
   ctx.fillStyle = "#ffffff";

   for (let i = 0; i < glyphs.length; i++) 
   {
      const ch = glyphs[i];
      if (ch === " ") continue;

      const col = i % gridColumn;
      const row = Math.floor(i / gridColumn);
      ctx.fillText(ch, col * cellSize, row * cellSize);
   }
};

// Heavily taken help from https://www.a1k0n.net/2011/07/20/donut-math.html 
// All credits for this goes to a1k0n the GOAT