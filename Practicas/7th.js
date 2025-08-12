const products = [
    { id: 1, name: 'laptop', price: 900},
    { id: 2, name: 'Mouse', price: 25},
    { id: 3, name: 'Monitor', price: 150},
    { id: 4, name: 'Teclado', price: 45}
]

const expensiveProduct = products.find(p => p.price > 100 );

console.log(expensiveProduct);