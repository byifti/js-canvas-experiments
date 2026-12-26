const screen = document.getElementById("screen");
const ctx = screen.getContext("2d");

const totalHeight = 9; 
let bottomRadius = 3;
const radiusStep = 0.5;

const thetaStep = 1 * Math.PI / 180;
const hStep = 0.3;
const scale = Math.min(screen.width, screen.height) * 0.06
let cameraDistance = 45;

let aX = 1 * Math.PI/180;
let bZ = 1 * Math.PI/180;

function animateCone()
{
   ctx.clearRect(0, 0, screen.width, screen.height);
   
   ctx.save();

   ctx.translate(screen.width/2, screen.height/1.5)

   for(let theta = 0; theta <= 2*Math.PI; theta+=thetaStep)
   {

      let cosTheta = Math.cos(theta);
      let sinTheta = Math.sin(theta);

      let sinA = Math.sin(aX);
      let cosA = Math.cos(aX);

      let sinB = Math.sin(bZ);
      let cosB = Math.cos(bZ);

      for(let h=0; h<=totalHeight; h+=hStep)
      {  
         let r1 = bottomRadius * (1 - h / totalHeight); // radius of bottom cone's circle

         let circleX = r1*cosTheta;
         let circleZ = r1*sinTheta;

         let coneX = circleX * cosB - (h*cosA-circleZ*sinA)*sinB;
         let coneY = circleX * sinB + (h*cosA-circleZ*sinA)*cosB;
         let coneZ = h*sinA+circleZ*cosA;

         let [projectedX,projectedY] = projectedCords(coneX, coneY, coneZ);

         renderCone(projectedX, projectedY);

      }

      let h = 0
      if(h === 0)
      {
         drawSurface();
      }

      function drawSurface()
      {
         for(let radius = 0; radius<=bottomRadius; radius+=radiusStep)
         {
            let circleX = radius*cosTheta;
            let circleZ = radius*sinTheta;

            let coneX = circleX * cosB - (h*cosA-circleZ*sinA)*sinB;
            let coneY = circleX * sinB + (h*cosA-circleZ*sinA)*cosB;
            let coneZ = h*sinA+circleZ*cosA;

            let [projectedX,projectedY] = projectedCords(coneX, coneY, coneZ);

            renderCone(projectedX, projectedY);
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

   requestAnimationFrame(animateCone);

}

animateCone()

function renderCone(x, y)
{
   ctx.fillStyle = "#ffffff" 
   ctx.fillRect(x,y,1,1);
};