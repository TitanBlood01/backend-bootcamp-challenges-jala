type RegisteredMotorcycle = {
    status: 'registered';
    registeredYear: number;
  };
  
  type UnregisteredMotorcycle = {
    status: 'unregistered';
  };
  
  type MotorcycleStatus = RegisteredMotorcycle | UnregisteredMotorcycle;
  
  const getMotorcycleStatus = (motorcycle: MotorcycleStatus): string => {
    if (motorcycle.status === 'registered') {
      return `Registered at year ${motorcycle.registeredYear}`;
    } else {
      return "Not registered";
    }
  };
  

  const bike1: MotorcycleStatus = { status: 'registered', registeredYear: 2020 };
  const bike2: MotorcycleStatus = { status: 'unregistered' };
  
  console.log(getMotorcycleStatus(bike1));
  console.log(getMotorcycleStatus(bike2));
  