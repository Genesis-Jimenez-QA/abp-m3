const historial = [];
const paises = [
  { codigo: "CL", nombre: "Chile", iva: 0.19, moneda: "CLP" },
  { codigo: "AR", nombre: "Argentina", iva: 0.21, moneda: "ARS" },
  { codigo: "MX", nombre: "México", iva: 0.16, moneda: "MXN" },
  { codigo: "ES", nombre: "España", iva: 0.21, moneda: "EUR" }
];

function mostrarMensajePantalla(texto) {
  console.log(texto);
  alert(texto);
}

function buscarPaisPorCodigo(codigo) {
  for (let index = 0; index < paises.length; index += 1) {
    if (paises[index].codigo === codigo) {
      return paises[index];
    }
  }

  return null;
}

function formatearMoneda(monto, moneda) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: moneda,
    minimumFractionDigits: 2
  }).format(monto);
}

function calcularIva(monto, iva) {
  return monto * iva;
}

function calcularTotalConIva(monto, iva) {
  return monto + iva;
}

function crearRegistro(pais, monto, iva, total) {
  return {
    pais: pais.nombre,
    moneda: pais.moneda,
    tasa: pais.iva,
    monto: Number(monto.toFixed(2)),
    iva: Number(iva.toFixed(2)),
    total: Number(total.toFixed(2))
  };
}

function mostrarMenu() {
  return prompt(
    "Calculadora de IVA\n\n" +
    "Selecciona una opción:\n" +
    "1. Calcular IVA\n" +
    "2. Salir"
  );
}

function mostrarPaisesDisponibles() {
  let mensaje = "Selecciona un país:\n";

  for (let index = 0; index < paises.length; index += 1) {
    const pais = paises[index];
    mensaje += `${index + 1}. ${pais.nombre} (${(pais.iva * 100).toFixed(0)}%)\n`;
  }

  return prompt(mensaje);
}

function solicitarNumero(mensaje) {
  let valor = null;

  while (valor === null) {
    const entrada = prompt(mensaje);

    if (entrada === null) {
      return null;
    }

    const numero = Number(entrada);

    if (!Number.isNaN(numero) && numero > 0) {
      valor = numero;
    } else {
      console.log("Ingresa un número válido mayor que cero.");
    }
  }

  return valor;
}

function calcularPromedioTasa() {
  if (historial.length === 0) {
    return 0;
  }

  let suma = 0;

  for (let index = 0; index < historial.length; index += 1) {
    suma += historial[index].tasa;
  }

  return suma / historial.length;
}

function obtenerPaisPorOpcion(opcion) {
  const indice = Number(opcion) - 1;

  if (Number.isNaN(indice) || indice < 0 || indice >= paises.length) {
    return null;
  }

  return paises[indice];
}

function registrarCalculo() {
  const opcionPais = mostrarPaisesDisponibles();

  if (opcionPais === null) {
    console.log("Operación cancelada.");
    return;
  }

  const pais = obtenerPaisPorOpcion(opcionPais);

  if (!pais) {
    console.log("Selecciona un país valido.");
    return;
  }

  const monto = solicitarNumero(`Ingresa el monto base en ${pais.moneda}:`);

  if (monto === null) {
    console.log("Operación cancelada.");
    return;
  }

  const iva = calcularIva(monto, pais.iva);
  const total = calcularTotalConIva(monto, iva);
  const registro = crearRegistro(pais, monto, iva, total);

  historial.push(registro);

  const mensajeResultado =
    `Cálculo registrado (${historial.length}):\n` +
    `País: ${registro.pais}\n` +
    `Base: ${formatearMoneda(registro.monto, registro.moneda)}\n` +
    `IVA: ${formatearMoneda(registro.iva, registro.moneda)}\n` +
    `Total: ${formatearMoneda(registro.total, registro.moneda)}`;

  mostrarMensajePantalla(mensajeResultado);
}

function mostrarHistorial() {
  if (historial.length === 0) {
    console.log("No hay cálculos en el historial.");
    return;
  }

  console.log("Historial de cálculos de IVA:");

  for (let index = 0; index < historial.length; index += 1) {
    const registro = historial[index];
    console.log(
      `${index + 1}. ${registro.pais} | Base: ${formatearMoneda(registro.monto, registro.moneda)} | ` +
      `IVA: ${formatearMoneda(registro.iva, registro.moneda)} | Total: ${formatearMoneda(registro.total, registro.moneda)}`
    );
  }
}

function iniciarAplicacion() {
  console.clear();
  console.log("Aplicación de consola iniciada.");

  let continuar = true;

  while (continuar) {
    const opcion = mostrarMenu();

    if (opcion === null || opcion === "2") {
      continuar = false;
      console.log("La aplicación finalizó.");
    } else if (opcion === "1") {
      registrarCalculo();
    } else {
      console.log("Selecciona una opción valida del menú.");
    }
  }
}

iniciarAplicacion();