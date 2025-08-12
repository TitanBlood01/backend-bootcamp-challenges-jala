type AllowedYears = 2018 | 2019 | 2020;

type MotorcycleType = {
  name: string;
  brand: string;
  year: AllowedYears;
  chasisNumber: string;
};

const filterAllowedMotorcycles = (motorcycles: MotorcycleType[]): Motorcycle[] => {
  return motorcycles.filter(m => m.year >= 2018 && m.year <= 2020);
}

const motorcycles: MotorcycleType[] = [
  { name: "Classic 350", brand: "Royal Enfield", year: 2019, chasisNumber: "ABCDE-12345-ZYXWV-2025" },
  { name: "Bullet 500", brand: "Royal Enfield", year: 2018, chasisNumber: "12345-ABCDE-12345-2025" },
  { name: "Interceptor 650", brand: "Royal Enfield", year: 2020, chasisNumber: "789XY-12345-ZYXWV-2025" }
];

const allowedMotorcycles = filterAllowedMotorcycles(motorcycles);

console.log(allowedMotorcycles);