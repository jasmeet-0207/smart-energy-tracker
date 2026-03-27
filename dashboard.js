/* DATA LOGIC */

let data = JSON.parse(localStorage.getItem("energyData")) || [];

let table = document.getElementById("energyTable");

let totalCost = 0;
let totalEnergy = 0;

let labels = [];
let energyValues = [];

data.forEach(d => {

let row = `
<tr>
<td>${d.appliance}</td>
<td>${d.hours}</td>
<td>${d.energy}</td>
<td>${d.cost}</td>
</tr>
`;

table.innerHTML += row;

totalCost += Number(d.cost);
totalEnergy += Number(d.energy);

labels.push(d.appliance);
energyValues.push(Number(d.energy));

});

document.getElementById("totalBill").innerText = "₹" + totalCost.toFixed(2);
document.getElementById("totalEnergy").innerText = totalEnergy.toFixed(2);
document.getElementById("totalDevices").innerText = data.length;

/* CHART */

let ctx = document.getElementById("energyChart");

new Chart(ctx, {
type: "bar",
data: {
labels: labels,
datasets: [{
label: "Energy Usage",
data: energyValues,
backgroundColor: "#4da3ff"
}]
}
});

/* DARK MODE */

function toggleMode() {
document.body.classList.toggle("dark");
}
/* 🔥 THREE.JS 3D ENERGY GLOBE */

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer({ alpha:true });
renderer.setSize(window.innerWidth, window.innerHeight);

document.getElementById("threeContainer").appendChild(renderer.domElement);

/* Globe */

const geometry = new THREE.SphereGeometry(3, 32, 32);
const material = new THREE.MeshBasicMaterial({
color: 0x00f0ff,
wireframe: true
});

const globe = new THREE.Mesh(geometry, material);
scene.add(globe);

camera.position.z = 8;

/* Animation */

function animate() {

requestAnimationFrame(animate);

globe.rotation.x += 0.002;
globe.rotation.y += 0.003;

renderer.render(scene, camera);
}

animate();