class Car {
  #brand;
  #model;
  speed;
  isTrunkOpen;

  constructor(carDetails) {
    this.#brand = carDetails.brand;
    this.#model = carDetails.model;
    this.speed = carDetails.speed;
    this.isTrunkOpen = carDetails.isTrunkOpen;
  };

  displayInfo() {
    console.log(`Brand: ${this.#brand} 
Model: ${this.#model}
Speed: ${this.speed} km/h
Trunk info: ${this.isTrunkOpen? 'opened': 'closed'}
      `)
  };

  go(){
    if (this.speed >= 0 && this.speed < 200 && !this.isTrunkOpen) {
      this.speed += 5;
    }
  };

  brake() {
    if (this.speed > 0 && this.speed <= 200) {
      this.speed -= 5;
    }
  };

  openTrunk() {
    if (!this.isTrunkOpen && this.speed === 0) {
      this.isTrunkOpen = true
    }
  };

  closeTrunk() {
    if (this.isTrunkOpen) {
      this.isTrunkOpen = false
    }
  };

};

class RaceCar extends Car {
  acceleration;

  constructor (carDetails) {
    super(carDetails);
    this.acceleration = carDetails.acceleration;
  };

  go(){
    if (this.speed >= 0 && this.speed < 300) {
      this.speed += this.acceleration;
    }
  };

  openTrunk() {
    return
  };

  closeTrunk() {
    return
  };
  
}


const cars = [
  {
    brand: 'Toyota',
    model: 'Corolla',
    speed: 0,
    isTrunkOpen: false
  },
  {
    brand: 'Tesla',
    model: 'Model 3',
    speed: 0,
    isTrunkOpen: false
  },
  {
    brand: 'McLaren',
    model: 'F1',
    speed: 0,
    acceleration: 20,
    type: 'race'
  }
].map((carDetails) => {
  if ( carDetails.type === 'race'){
    return new RaceCar(carDetails)
  };
  return new Car(carDetails);
});

console.log(cars[0]);
console.log(cars[1]);
console.log(cars[2])


cars[0].displayInfo();
cars[1].displayInfo();
cars[2].displayInfo();


let i = 0;
while (i < 39) {
  cars[1].go();
  i++;
}
i = 0
cars[1].displayInfo()

while (i < 20){
  cars[0].go();
  i++;
}
i = 0
cars[0].displayInfo();

while (i < 30) {
  cars[1].brake();
  i++
}
i = 0;
cars[1].displayInfo();

while (i < 13) {
  cars[2].go();
  i++
}
i = 0;
cars[2].displayInfo();
