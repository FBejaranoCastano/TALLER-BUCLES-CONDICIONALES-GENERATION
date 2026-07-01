let ventas = [120000, 95000, 150000, 80000, 200000];

let sumaAcumulativa = 0;
let numeroDias = ventas.length;

for (let index = 0; index < ventas.length; index++) {
  sumaAcumulativa += ventas[index];
}

console.log(
  `Promedio de ventas de la semana es: $${sumaAcumulativa / numeroDias}`,
);
