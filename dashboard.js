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
document.getElementById("totalEnergy").innerText = totalEnergy.toFixed(2) + " kWh";
document.getElementById("totalDevices").innerText = data.length;

let ctx = document.getElementById("energyChart");

new Chart(ctx, {

type: "bar",

data: {

labels: labels,

datasets: [{
label: "Energy Usage",
data: energyValues
}]

}

});