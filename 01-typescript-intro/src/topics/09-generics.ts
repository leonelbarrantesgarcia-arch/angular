export function whatIsMyType<T>(argument: T): T {
  return argument;
}

let amIString = whatIsMyType<string>("Hola Mundo");
let amINumber = whatIsMyType<number>(100);
let amIArray = whatIsMyType<number[]>([1, 2, 3, 4, 5]);

console.log(amIString.split(" "));
console.log(amINumber.toFixed());
console.log(amIArray.join(" - "));
