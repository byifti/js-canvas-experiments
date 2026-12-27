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

const edges = [
   // Front face
   [0, 1],
   [1, 3],
   [3, 2],
   [2, 0],

   // Back face

   [4, 5],
   [5, 7],
   [7, 6],
   [6, 4],

   // Side faces

   [0, 4],
   [1, 5],
   [2, 6],
   [3, 7]
];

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

let aX = 0; // x axis rotation angle
let bY = 0; // y axis rotation angle
let cZ = 0; // z axis rotation angle

const scale = Math.min(screen.width, screen.height) * 0.01;
let cameraDistance = 20;


function spinningCube()
{  
   ctx.clearRect(0, 0, screen.width, screen.height);
   ctx.save();
   ctx.translate(screen.width/2, screen.height/2);

   drawWireframe();

   ctx.restore();

   aX += 1; // These control speed of rotation
   bY += 1;
   cZ += 1;

   requestAnimationFrame(spinningCube);

}

spinningCube();

function drawWireframe()
{
   for(let i=0; i<=(edges.length-1); i++)
   {
      let vertexIndex1 = edges[i][0];
      let vertexIndex2 = edges[i][1];
      let vertex1 = vertices[vertexIndex1];
      let vertex2 = vertices[vertexIndex2];
      let [x1, y1, z1] = [vertex1.x, vertex1.y, vertex1.z];
      let [x2, y2, z2] = [vertex2.x, vertex2.y, vertex2.z];

      [x1, y1, z1] = rotation.xRotation(x1, y1, z1, aX);
      [x2, y2, z2] = rotation.xRotation(x2, y2, z2, aX);

      [x1, y1, z1] = rotation.yRotation(x1, y1, z1, -bY);
      [x2, y2, z2] = rotation.yRotation(x2, y2, z2, -bY);

      [x1, y1, z1] = rotation.zRotation(x1, y1, z1, cZ);
      [x2, y2, z2] = rotation.zRotation(x2, y2, z2, cZ);

      let [projectedX1, projectedY1] = projectedCords(x1, y1, z1);
      let [projectedX2, projectedY2] = projectedCords(x2, y2, z2);

      drawEdge(projectedX1, projectedY1, projectedX2, projectedY2);

   }

}

function drawVertices(x, y)
{
   ctx.beginPath(); 
   ctx.arc(x, y, 5, 0, 2*Math.PI);
   ctx.fillStyle = "#ab0000";
   ctx.fill(); 
}

function drawEdge(x1, y1, x2, y2)
{
   ctx.beginPath();
   ctx.moveTo(x1, y1);
   ctx.lineTo(x2, y2);
   ctx.strokeStyle = "#ffffff";
   ctx.lineWidth = 2;
   ctx.stroke();
};

function projectedCords(x, y, z)
{
   let projectedX = scale * cameraDistance * x / (cameraDistance + z);
   let projectedY = scale * cameraDistance * y / (cameraDistance + z);
   return [projectedX, -projectedY];
};