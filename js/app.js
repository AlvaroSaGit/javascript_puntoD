// 1. Factura de compra simple

// Se solicita nombre, precio y cantidad
let nombre_producto = prompt("Ingrese el nombre de producto");

let precio = parseFloat(prompt("Ingrese el precio del producto"));

let cantidad = parseInt(prompt("Ingrese la cantidad comprada"));

let total = precio * cantidad;
// Se prueba una manera de imprimir
alert(`El total a pagar por ${cantidad} ${nombre_producto} es: ${total}`);

// 2. Salario Semanal

// Se solicita las horas tabajadas y el valor por hora
let horas_trabajadas = parseInt(prompt("Ingrese las horas trabajadas: "));

let valor_hora = parseFloat(prompt("Ingrese el valor por hora"));

let salario = horas_trabajadas * valor_hora;

alert("Horas trabajadas: "+horas_trabajadas+"\nValor hora: "+valor_hora+"\nSalario: "+salario)

// 3. Promedio de edad en un grupo

// Se solicita la edad de las 4 personas
let edad1 = parseInt(prompt("Ingrese la edad de la persona 1"));
let edad2 = parseInt(prompt("Ingrese la edad de la persona 2"));
let edad3 = parseInt(prompt("Ingrese la edad de la persona 3"));
let edad4 = parseInt(prompt("Ingrese la edad de la persona 4"));

promedio = (edad1 + edad2 + edad3 + edad4) / 4;

alert("El promedio de edad de las 4 personas es de: " + promedio);

// 4. Consumo de gasolina

// Se solicita los kilometros y su consumo
let kilometro = parseFloat(prompt("Ingrese la cantidad de kilometros recorridos"));

let consumo_km = parseFloat(prompt("Ingrese el consumo por kilometro"));

let litro_total = consumo_km * kilometro;

alert("Los litros totales consumidos: "+litro_total);

// 5. Tiempo de viaje

// Se solicita el kilometro recorrido y la velocidad promedio
let recorrido_kilometro = parseFloat(prompt("Ingrese la distancia recorrida en kilometros"));

let velocidad_promedio = parseFloat(prompt("Ingrese la velocidad promedio (KM/H)"));

let tiempo_estimado = recorrido_kilometro / velocidad_promedio;

alert("El tiempo de viaje (horas) fue de: " + tiempo_estimado);

// 6. Conversion de minutos a horas y minutos

// Se solicita los minutos y luego se hace la conversion
let numero_minutos = parseInt(prompt("Ingrese el minuto"));

let conversion_hora = parseInt(numero_minutos / 60);
let conversion_minutos = numero_minutos % 60;
alert(conversion_hora + " Horas y " + conversion_minutos + " Minutos");

// 7. Calculo de descuento simple

// Se ingresa el precio del producto y se le aplica el descuento
let precio_producto = parseFloat(prompt("Ingrese el precio de un producto"));

let precio_final = precio_producto - (precio_producto * 0.10);

alert("El precio final es de: "+precio_final+"\nDescuento aplicado (10%)");
