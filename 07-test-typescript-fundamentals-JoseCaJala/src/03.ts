type AllowedBrands = 'Royal Enfield' | 'Yamaha' | 'Honda';

const isClassicBrand = (brand: AllowedBrands): boolean => {
  return ['Royal Enfield', 'Yamaha', 'Honda'].includes(brand);
};

console.log(isClassicBrand('Royal Enfield'));
console.log(isClassicBrand('Kawasaki')); //this generate an error
