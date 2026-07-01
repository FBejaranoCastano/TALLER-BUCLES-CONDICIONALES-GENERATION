let ventas = [120000, 95000, 150000, 80000, 200000];

let diaMasVendido = ventas[0];

for (let index = 0; index < ventas.length; index++) {
  if (ventas[index] > diaMasVendido) {
    diaMasVendido = ventas[index];
  }
}

console.log(`El día que mas se vendio fue: $${diaMasVendido}`);
