// =======================
// EJERCICIOS 1 - 12
// =======================

// 1. Área de cultivo rectangular
function ejercicio1() {
  let base = parseFloat(prompt("Ingrese el valor de la base del terreno (m):"));
  let altura = parseFloat(prompt("Ingrese el valor de la altura del terreno (m):"));
  let area = base * altura;
  alert("El área total del cultivo es: " + area + " m²");
}

// 2. Promedio de producción de arroz en tres fincas
function ejercicio2() {
  let f1 = parseFloat(prompt("Producción de la finca 1 (toneladas):"));
  let f2 = parseFloat(prompt("Producción de la finca 2 (toneladas):"));
  let f3 = parseFloat(prompt("Producción de la finca 3 (toneladas):"));
  let promedio = (f1 + f2 + f3) / 3;
  alert("El promedio de producción es: " + promedio.toFixed(2) + " toneladas");
}

// 3. Valor total en librería
function ejercicio3() {
  let libro1 = parseFloat(prompt("Ingrese el precio del libro 1:"));
  let libro2 = parseFloat(prompt("Ingrese el precio del libro 2:"));
  let libro3 = parseFloat(prompt("Ingrese el precio del libro 3:"));
  let total = libro1 + libro2 + libro3;
  alert("El costo total es: $" + total.toFixed(2));
}

// 4. Cuadrado de un número
function ejercicio4() {
  let num = parseFloat(prompt("Ingrese un número:"));
  let cuadrado = num * num;
  alert("El cuadrado de " + num + " es: " + cuadrado);
}

// 5. Conversión de pesos colombianos a dólares
function ejercicio5() {
  let pesos = parseFloat(prompt("Ingrese la cantidad en pesos colombianos:"));
  let tasa = parseFloat(prompt("Ingrese la tasa de conversión (1 USD = ? COP):"));
  let dolares = pesos / tasa;
  alert("El equivalente en dólares es: $" + dolares.toFixed(2));
}

// 6. Conversión de millas a kilómetros
function ejercicio6() {
  let millas = parseFloat(prompt("Ingrese la cantidad de millas:"));
  let km = millas * 1.609;
  alert(millas + " millas equivalen a " + km.toFixed(2) + " km");
}

// 7. Área de un triángulo
function ejercicio7() {
  let base = parseFloat(prompt("Ingrese la base del triángulo (m):"));
  let altura = parseFloat(prompt("Ingrese la altura del triángulo (m):"));
  let area = (base * altura) / 2;
  alert("El área del triángulo es: " + area + " m²");
}

// 8. Conversión de mililitros a litros
function ejercicio8() {
  let ml = parseFloat(prompt("Ingrese la cantidad en mililitros:"));
  let litros = ml / 1000;
  alert(ml + " ml equivalen a " + litros.toFixed(2) + " litros");
}

// 9. Valor total de compra de naranjas
function ejercicio9() {
  let precioKilo = parseFloat(prompt("Ingrese el precio por kilo de naranjas:"));
  let kilos = parseFloat(prompt("Ingrese la cantidad de kilos comprados:"));
  let total = precioKilo * kilos;
  alert("El costo total de la compra es: $" + total.toFixed(2));
}

// 10. Costo de gasolina en un viaje
function ejercicio10() {
  let galones = parseFloat(prompt("Ingrese la cantidad de galones:"));
  let precioGalon = parseFloat(prompt("Ingrese el precio por galón:"));
  let total = galones * precioGalon;
  alert("El costo total de la gasolina es: $" + total.toFixed(2));
}

// 11. Nota aprobatoria o no aprobatoria
function ejercicio11() {
  let nota = parseFloat(prompt("Ingrese la nota del estudiante:"));
  if (nota >= 3.0) {
    alert("La nota es " + nota + " - APROBATORIA ✅");
  } else {
    alert("La nota es " + nota + " - NO APROBATORIA ❌");
  }
}

// 12. Descuento en supermercado (10% en frutas si supera $50.000)
function ejercicio12() {
  let compra = parseFloat(prompt("Ingrese el valor de la compra:"));
  let total = compra;
  if (compra > 50000) {
    total = compra * 0.9; // aplica 10% de descuento
    alert("La compra supera $50.000. Se aplica 10% de descuento.\nTotal a pagar: $" + total.toFixed(2));
  } else {
    alert("Total a pagar (sin descuento): $" + total.toFixed(2));
  }
}

// 13. Precio entrada cine según edad
function ejercicio13() {
  let edad = parseInt(prompt("Ingrese su edad:"));
  let precio = 0;

  if (edad < 12) {
    precio = 10000;
  } else if (edad <= 60) {
    precio = 20000;
  } else {
    precio = 12000;
  }

  alert("El valor de la entrada es: $" + precio);
}

// 14. Compra de huevos
function ejercicio14() {
  let cantidad = parseInt(prompt("Ingrese la cantidad de huevos comprados:"));
  let precioUnidad = cantidad > 200 ? 400 : 500;
  let total = cantidad * precioUnidad;

  alert("El valor total a pagar es: $" + total);
}

// 15. Hotel en Cartagena
function ejercicio15() {
  let noches = parseInt(prompt("Ingrese la cantidad de noches:"));
  let precioNoche = 120000;
  let total = noches * precioNoche;

  if (noches > 5) {
    total *= 0.85; // aplica 15% descuento
  }

  alert("El total a pagar es: $" + total.toFixed(2));
}

// 16. Impuesto en Canadá (13%)
function ejercicio16() {
  let compra = parseFloat(prompt("Ingrese el valor de la compra:"));
  let total = compra * 1.13; // aplica 13% impuesto
  alert("El valor final con impuesto es: $" + total.toFixed(2));
}

// 17. Consulta médica EPS según edad
function ejercicio17() {
  let edad = parseInt(prompt("Ingrese la edad del paciente:"));
  let costo = 0;

  if (edad < 5) {
    costo = 0;
  } else if (edad <= 60) {
    costo = 30000;
  } else {
    costo = 15000;
  }

  alert("El costo de la consulta es: $" + costo);
}

// 18. Tienda de ropa en México
function ejercicio18() {
  let compra = parseFloat(prompt("Ingrese el valor de la compra:"));
  let total = 0;

  if (compra > 2000) {
    total = compra * 0.8; // 20% descuento
  } else {
    total = compra * 0.95; // 5% descuento
  }

  alert("El total a pagar es: $" + total.toFixed(2));
}

// 19. Parqueadero en Neiva
function ejercicio19() {
  let horas = parseInt(prompt("Ingrese el número de horas de parqueo:"));
  let total = 0;

  if (horas <= 5) {
    total = horas * 2000;
  } else {
    total = (5 * 2000) + ((horas - 5) * 1500);
  }

  alert("El total a pagar es: $" + total);
}

// 20. Tren en Londres según distancia
function ejercicio20() {
  let km = parseFloat(prompt("Ingrese la distancia a recorrer en km:"));
  let costo = 0;

  if (km <= 50) {
    costo = 10;
  } else if (km <= 200) {
    costo = 20;
  } else {
    costo = 35;
  }

  alert("El costo del viaje es: £" + costo);
}
