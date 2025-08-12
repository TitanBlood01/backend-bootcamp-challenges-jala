 /*## Exercise 1

**Description:** Create a strongly typed function to build a `Motorcycle` object. The `chasisNumber` must follow a specific format, and `itHasInsurance` is optional. 
*/

type Motorcycle = {
    name: string;
    brand: string;
    chasisNumber: string;
    itHasInsurance?: boolean;
};

 function createMotorcycle(
    name: string,
    brand: string,
    chasisNumber: string,
    itHasInsurance?: boolean
 ) : Motorcycle {
    const chasisRegex = /^[A-Z0-9]{5}-[A-Z0-9]{5}-[A-Z0-9]{5}-2025$/;
    if (!chasisRegex.test(chasisNumber)) {
        throw new Error("chasis number must match format: SJUDB-UDNIO-NDUIN-2025")
    }

    return {
        name,
        brand,
        chasisNumber,
        itHasInsurance
    };
 }

 const myMotorcycle = createMotorcycle(
    "Continental",
    "Royal Enfield",
    "78BYBU-34MMKL-90BN9-7687JK",
    true
 );

console.log(myMotorcycle);