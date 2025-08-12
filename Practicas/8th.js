const numbers = [ 4, 2, -3, 5]

const negativeNumbers = numbers.findIndex(n => n < 0);

console.log(negativeNumbers);

const files = ['documento.pdf', 'foto.png', 'notas.txt', 'informe.docx'];

const txtFile = files.findIndex(f => (f.includes('.txt')));

console.log(txtFile);