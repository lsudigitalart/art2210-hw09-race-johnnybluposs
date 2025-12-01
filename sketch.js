let racer1;
let racer2;
let racer3;
let racer4;
function setup() {
  createCanvas(400, 400);
  // Create the instance of the object.
  racer1 = new RaceCar (50, 50, random(), "red") //put values in place of racecar function values (put random for speed, color)
  racer2 = new RaceCar (150, 50, random(), "blue")
  racer3 = new RaceCar (250, 50, random(), "green")
  racer4 = new RaceCar (350, 50, random(), "orange")
}

function draw() {
  background(220);
  // Call the the method within the object to display the car.
  racer1.display();
  racer2.display();
  racer3.display();
  racer4.display();
  racer1.move();
  racer2.move();
  racer3.move();
  racer4.move();
}

//function  // Define temporary variables for the object inputs.
function RaceCar(tempY, tempSize, tempSpeed, tempColor) {
 this.speed = tempSpeed; // Assign the temporary variables coming in to instanced this. varibales.
  this.color = tempColor;
  this.size = tempSize;
  this.yPos = tempY;
  this.xPos = 10;

  this.display = function() { // A method for displaying the race car.
    fill(this.color)
    square(this.xPos, this.yPos, this.size);
  }

  this.move = function() {
    //this.xPos = this.xPos * this.speed;
        this.xPos = this.xPos + this.speed;

  }

}

// check first example on notion page for ideas