const screen = document.getElementById("screen");
const ctx = screen.getContext("2d");

const r1 = 2; // radius of cylinder
const radiusStep = 0.5;
const height = 10;
const thetaStep = 1 * Math.PI / 180;
const hStep = 0.25;

const scale = Math.min(screen.width, screen.height) * 0.06
let cameraDistance = 45;

let aX = 1 * Math.PI/180;
let bZ = 1 * Math.PI/180;

function animateCylinder()
{
   ctx.clearRect(0, 0, screen.width, screen.height);
   
   ctx.save();

   ctx.translate(screen.width/2, screen.height/1.5)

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

         renderCylinder(projectedX, projectedY);

      }

      let h = 0
      if(h === 0)
      {
         drawSurface(h);
      }
   
      h = height;
      if(h === height)
      {
         drawSurface(h);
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
            renderCylinder(projectedX, projectedY);
         }
      }

      function projectedCords(x, y, z)
      {
         let projectedX = scale * cameraDistance * x / (cameraDistance + z);
         let projectedY = scale * cameraDistance * y / (cameraDistance + z);
         return [projectedX, -projectedY];
      };

   }

   ctx.restore();

   aX += 1 * Math.PI / 180;
   bZ += 1 * Math.PI / 180;

   requestAnimationFrame(animateCylinder);

}

animateCylinder()

function renderCylinder(x, y)
{
   ctx.fillStyle = "#ffffff" 
   ctx.fillRect(x,y,1,1);
};