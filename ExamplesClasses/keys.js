const array1 = ["a", "b", "c"];
array1["salchipapa"] = "d"
const iterator = array1.keys();
console.log(array1.keys());
console.log(array1);

for (const key of iterator) {
  console.log("Explicacion indice key:", key);
}

// Expected output: 0
// Expected output: 1
// Expected output: 2

/////////////////////////////////////////////
const arr = ["a", , "c"];
const sparseKeys = Object.keys(arr);
const denseKeys = [...arr.keys()];
console.log("Explicacion de keys en matrices dispersas en object", sparseKeys); // ['0', '2']
console.log("Explicacion de keys en matrices dispersas con un array", denseKeys); // [0, 1, 2]


/////////////////////////////////////////////

const arrayLike = {
    length: 3,
  };
  for (const entry of Array.prototype.keys.call(arrayLike)) {
    console.log("Explicacion de keys en objetos que parecen arrays haciendo un llamado", entry);
  }
  // 0
  // 1
  // 2
  
