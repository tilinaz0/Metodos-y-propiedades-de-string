//Metodos y propiedades de string
//propiedad .length saber el num de caracteres

let miFrase= "Aprendiendo Javascript"

console.log(miFrase.length);

//.toUppercase() sirve para convertir a mayusculas un texto

let miFraseMayuscula= miFrase.toUpperCase();

console.log(miFraseMayuscula);

//.toLowerCase() convierte a minusculas un texto

let miFraseMinuscula= miFrase.toLowerCase();

console.log(miFraseMinuscula)

let nombre= "KarlA cRuz"

let nombreMayuscula= nombre.toUpperCase();

console.log(nombreMayuscula);

//.IndexOf () Conocer la posicion de un texto

let producto= "Monitor de 20 pulgadas";

console.log(producto.indexOf("Monitor"));
console.log(producto.indexOf("pulgadas"));

// .includes () Conocer si existe coincidencia en la cadena de caracteres

console.log(producto.includes("Monitor"));
console.log(producto.includes("monitor"));

//concatenar texto

//primera forma
let precio= "50 dolares"

console.log("El precio del "+ producto + " es de: " + precio);
console.log("El precio del ", producto, " es de: ",precio);

//segunda forma: Templates literal

console.log(`el precio del: ${producto} es de: ${precio}`);

 // .replace() remplaza un texto dentro de una cadena de caracteres

console.log(producto.replace("Monitor", "Monitor curvo"));

//.slice para cortar 

console.log(producto.slice(0-10));

let usuario= "Evelin"

console.log(usuario.slice(0,2));

//metodo .repeat

let texto="en promocion" .repeat(3);

console.log(`${producto} ${texto}`)

//metodo .split()

let hobbies = "leer,caminar,bailar,cantar";

console.log(hobbies.split(","));