let data = JSON.parse(localStorage.getItem("energyData")) || [];

let totalEnergy = 0;
let totalCost = 0;

data.forEach(d => {

totalEnergy += Number(d.energy);
totalCost += Number(d.cost);

});

document.getElementById("report").innerHTML = `
<h2>Total Energy Used: ${totalEnergy.toFixed(2)} kWh</h2>
<h2>Total Cost: ₹${totalCost.toFixed(2)}</h2>
<h3>Total Records: ${data.length}</h3>
`;

function downloadPDF(){

const { jsPDF } = window.jspdf;

let doc = new jsPDF();

doc.text("Smart Energy Consumption Report",20,20);
doc.text("Total Energy Used: " + totalEnergy.toFixed(2) + " kWh",20,40);
doc.text("Total Cost: ₹" + totalCost.toFixed(2),20,60);

doc.save("Energy_Report.pdf");

}