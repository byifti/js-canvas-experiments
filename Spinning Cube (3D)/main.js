const screen = document.getElementById("screen");
const ctx = screen.getContext("2d");

const vertices = [
   {x: 10, y: 10, z:10}, //0      // front vertices
   {x: -10, y: 10, z:10}, // 1
   {x: 10, y: -10, z:10}, // 2
   {x: -10, y: -10, z:10}, // 3
   {x: 10, y: 10, z:-10}, // 4     // back vertices
   {x: -10, y: 10, z:-10}, // 5
   {x: 10, y: -10, z:-10}, // 6
   {x: -10, y: -10, z:-10}, // 7
]

const rotation = {
   xRotation(x, y, z, theta) // Using x rotation matrix
   {
      theta = theta * Math.PI / 180
      let rotatedX = x;
      let rotatedY = y*Math.cos(theta) - z*Math.sin(theta);
      let rotatedZ = y*Math.sin(theta) + z*Math.cos(theta);
      return [rotatedX, rotatedY, rotatedZ];
   },

   yRotation(x, y, z, theta) // Using y rotation matrix
   {
      theta = theta * Math.PI / 180
      let rotatedX = x*Math.cos(theta) + z*Math.sin(theta);
      let rotatedY = y;
      let rotatedZ = -x*Math.sin(theta) + z*Math.cos(theta);
      return [rotatedX, rotatedY, rotatedZ];

   },

   zRotation(x, y, z, theta) // Using z rotation matrix
   {
      theta = theta * Math.PI / 180
      let rotatedX = x*Math.cos(theta) - y*Math.sin(theta); 
      let rotatedY = x*Math.sin(theta) + y*Math.cos(theta);
      let rotatedZ = z;
      return [rotatedX, rotatedY, rotatedZ];
   }
}

const scale = Math.min(screen.width, screen.height) * 0.01;
let cameraDistance = 20;

ctx.translate(screen.width/2, screen.height/2)

for (const vertex of vertices) {

  let [projectedX, projectedY] = projectedCords(vertex.x, vertex.y, vertex.z);
  
  drawVertices(projectedX, projectedY);

}

function projectedCords(x, y, z)
{
   let projectedX = scale * cameraDistance * x / (cameraDistance + z);
   let projectedY = scale * cameraDistance * y / (cameraDistance + z);
   return [projectedX, -projectedY];
};



function drawVertices(x, y)
{
   ctx.beginPath(); 
   ctx.arc(x, y, 3, 0, 2*Math.PI);
   ctx.fillStyle = "#ffffff";
   ctx.fill(); 
}