let numeroPedidos = 20;

for (let index = 1; index <= numeroPedidos; index++) {
  if (index % 2 === 0) {
    console.log(`Pedido ${index} -> Persona A`);
  } else {
    console.log(`Pedido ${index} -> Persona B`);
  }
}
