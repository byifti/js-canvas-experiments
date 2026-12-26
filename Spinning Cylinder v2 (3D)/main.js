const screen = document.getElementById("screen");
const ctx = screen.getContext("2d");

const r1 = 3; // radius of cylinder
const height = 8;
const radiusStep = 0.5;
const thetaStep = 1 * Math.PI / 180;
const hStep = 0.3;

const scale = Math.min(screen.width, screen.height) * 0.06
let cameraDistance = 45;

let aX = 1 * Math.PI/180;
let bZ = 1 * Math.PI/180;

const cellSize = 10;
const gridRow = Math.floor(screen.height / cellSize); // More row = more height // This is my canvas' height translated from px scale to grid scale 
const gridColumn = Math.floor(screen.width / cellSize) // More column = more wdith // This is my canvas' width translated from px scale to grid scale 
const arraySize = gridRow * gridColumn;
const depth = new Array(arraySize).fill(0);
const glyphs = new Array(arraySize).fill(" ");
const brightness = [".", ",", "-", "~", ":", ";", "=", "!", "*", "#", "$", "@"];

function animateCylinder()
{
   ctx.clearRect(0, 0, screen.width, screen.height);
   
   ctx.save();

   depth.fill(0);
   glyphs.fill(" ");

   for(let theta = 0; theta <= 2*Math.PI; theta+=thetaStep)
   {
      let cosTheta = Math.cos(theta);
      let sinTheta = Math.sin(theta);

      let circleX = r1*cosTheta;
      let circleZ = r1*sinTheta;

      let sinA = Math.sin(aX);
      let cosA = Math.cos(aX);

      let sinB = Math.sin(bZ);
      let cosB = Math.cos(bZ);

      for(let h=0; h<=height; h+=hStep)
      {

         let cylinderX = circleX * cosB - (h*cosA-circleZ*sinA)*sinB;
         let cylinderY = circleX * sinB + (h*cosA-circleZ*sinA)*cosB;
         let cylinderZ = h*sinA+circleZ*cosA;

         let [projectedX,projectedY] = projectedCords(cylinderX, cylinderY, cylinderZ);
         
         renderAscii(cylinderX, cylinderY, cylinderZ, projectedX, projectedY);

      }

      let h = 0
      if(h === 0)
      {
         drawSurface(h)
      }
   
      h = height;
      if(h === height)
      {
         drawSurface(h)
      }

      function drawSurface(surfaceHeight)
      {
         for(let radius = 0; radius<=r1; radius+=radiusStep)
         {
            let circleX = radius*cosTheta;
            let circleZ = radius*sinTheta;

            let cylinderX = circleX * cosB - (surfaceHeight*cosA-circleZ*sinA)*sinB;
            let cylinderY = circleX * sinB + (surfaceHeight*cosA-circleZ*sinA)*cosB;
            let cylinderZ = surfaceHeight*sinA+circleZ*cosA;

            let [projectedX,projectedY] = projectedCords(cylinderX, cylinderY, cylinderZ);

            renderAscii(cylinderX, cylinderY, cylinderZ, projectedX, projectedY);

         }
      }

      function projectedCords(x, y, z)
      {
         let projectedX = scale * cameraDistance * x / (cameraDistance + z);
         let projectedY = scale * cameraDistance * y / (cameraDistance + z);
         return [projectedX, -projectedY];
      };

      function translateGridPositions(canvasXcords, canvasYcords) // THis turns 2d projection cords into projected grid positions of the grid ruler
      {
         const gridX = Math.floor((canvasXcords + screen.width / 2) / cellSize);
         const gridY = Math.floor((canvasYcords + screen.height / 2) / cellSize);
         return [gridX, gridY]
      }

      function renderAscii(cordsX,cordsY,cordsZ, projectedX, projectedY)
      {
         let inverseZ = 1 / (cordsZ + cameraDistance);

         const luminance = - 3 * cordsX - cordsZ; // raw range: [-3.162, +3.162]
         const normalized = Math.min(1, Math.max(0, luminance) / Math.sqrt(10));

         let [projectedGridX, projectedGridY] = translateGridPositions(projectedX, projectedY);

         if (projectedGridX < 0 || projectedGridX >= gridColumn || projectedGridY < 0 || projectedGridY >= gridRow) // Checks if the projected grid is out of the screen/canvas
         {
            return;
         }

         let index = projectedGridX + gridColumn * projectedGridY; // Turns 2d (X,Y) grid position into 1d number for array index

         if(inverseZ>depth[index])
         {
            depth[index] = inverseZ;

            
            const maxIndex = brightness.length - 1;
            const brightnessIndex = Math.min(maxIndex, Math.floor(normalized*maxIndex));
            
            glyphs[index] = brightness[brightnessIndex];

         }
      }

   }

   renderCylinder()

   ctx.restore();

   aX += 1 * Math.PI / 180;
   bZ += 1 * Math.PI / 180;

   requestAnimationFrame(animateCylinder);

}

animateCylinder()

function renderCylinder()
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