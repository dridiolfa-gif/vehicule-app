interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

class Car implements Vehicle {
  constructor(
    public make: string,
    public model: string,
    public year: number,
  ) {}

  start(): void {
    console.log("Car engine started");
  }
}

const car = new Car("Toyota", "Corolla", 2024);
car.start();

const output = document.getElementById("output");

if (output) {
  output.textContent = `Car: ${car.make} ${car.model} (${car.year}) - Car engine started`;
}
