const screen = document.getElementById("screen");
const ctx = screen.getContext("2d");

let r1 = 10; // Circle's radius
let r2 = 3; 
let aX = 35 * Math.PI/180; // x-rotation matrix's angle
let bZ = 0 * Math.PI/180; // z-rotation matrix's angle. We'll change values of these two to give Z and X axis rotation to whole sphere
let k2 = 1;
let k1 = Math.min(screen.width, screen.height) * k2 * 3 / (8 * (r1 + r2)); // changed from 8*(r1+r2) to 10

let thetaStep = 5 * Math.PI/180;
let phiStep = 8 * Math.PI/180;


// const screenCenterX = (screen.width - rectWidth) / 2;
// const screenCenterY = (screen.height - rectHeight) / 2;

function animateSphere()
{
   ctx.clearRect(0, 0, screen.width, screen.height);
   
   ctx.save();

   ctx.translate(screen.width/2, screen.height/2)

   for(let theta=0; theta<=2*Math.PI; theta+=thetaStep) // Loop to create circle on XY plane
   {

      let sinA = Math.sin(aX);
      let cosA = Math.cos(aX);

      let sinB = Math.sin(bZ);
      let cosB = Math.cos(bZ);

      let sinTheta = Math.sin(theta);
      let cosTheta = Math.cos(theta);

      let circleX = r1*cosTheta;
      let circleY = r1 * sinTheta; // These two calculate the circle's cords of the sphere

      
      for(let phi = 0; phi<=2*Math.PI; phi+=phiStep) // Loop to create the sphere around Y axis
      {
         let cosPhi = Math.cos(phi);
         let sinPhi = Math.sin(phi);

         let sphereX = circleX * (cosB*cosPhi + sinA*sinB*sinPhi) - circleY*cosA*sinB;
         let sphereY = circleX * (cosPhi*sinB - cosB*sinA*sinPhi) + circleY*cosA*cosB;
         let sphereZ = cosA * circleX * sinPhi + circleY * sinA; // These are the X, Y, Z cords of a point of Torus' rotation.
         //  By changing angles we can get every point (or basis) of the sphere' rotation.
         //  Sweep theta and phi from 0 to 2pi to make the sphere. Change A, B value to rotate the sphere in X and Z axis. 
         // These 3 are the main cords that I need to draw
         let inverseZ = 1 / sphereZ;

         function projectedCords(x, y, z)
         {
            let projectedX = (k1*x) / k2 + z;
            let projectedY = (k1*y) / k2 + z;
            return [projectedX, projectedY];
         };

         let [projectedX, projectedY] = projectedCords(sphereX, sphereY, sphereZ);
         renderSphere(projectedX, projectedY);
         // calculate luminance
         let luminance = cosPhi*cosTheta*sinB - cosA*cosTheta*sinPhi - sinA*sinTheta + cosB*(cosA*sinTheta - cosTheta*sinA*sinPhi);
         
      }
      
   }

   ctx.restore();

   aX += 2 * Math.PI / 180;
   bZ += 2 * Math.PI / 180;

   requestAnimationFrame(animateSphere);
};

animateSphere();

function renderSphere(x, y)
{
   ctx.fillStyle = "#ffffff" 
   ctx.fillRect(x,y,1,1);
};
