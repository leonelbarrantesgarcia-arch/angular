export interface Passenger {
  name: string;
  children?: string[];
}

const passenger1: Passenger = {
  name: "Leonel",
};

const passenger2: Passenger = {
  name: "Fernando",
  children: ["Natalia", "Elizabeth"],
};

const ReturnChildrenNumber = (passenger: Passenger): number => {
  const howManyChildren = passenger.children?.length || 0;
  //   const howManyChildren = passenger.children?.length;

  console.log(passenger.name, howManyChildren);

  return howManyChildren;
};

ReturnChildrenNumber(passenger1);
ReturnChildrenNumber(passenger2);
