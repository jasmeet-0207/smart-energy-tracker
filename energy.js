const RATE = 8;

let appliances = [
    { name: "AC", power: 1500 },
    { name: "Fan", power: 75 },
    { name: "TV", power: 120 },
    { name: "Refrigerator", power: 200 },
    { name: "Washing Machine", power: 500 }
];

function saveEnergyData(appliance, hours) {

    let power = appliances.find(a => a.name === appliance).power;

    let energy = (power * hours) / 1000;

    let cost = energy * RATE;

    let data = {
        appliance: appliance,
        hours: hours,
        energy: energy.toFixed(2),
        cost: cost.toFixed(2)
    };

    let energyData = JSON.parse(localStorage.getItem("energyData")) || [];

    energyData.push(data);

    localStorage.setItem("energyData", JSON.stringify(energyData));
}