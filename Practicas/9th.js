const words = ['hola mundo', "buenos dias"];

const statement = words.flatMap(w => w.split(" ") ).join(" ");

console.log(statement);
