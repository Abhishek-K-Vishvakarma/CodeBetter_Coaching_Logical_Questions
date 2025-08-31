// 1 Question is herre


// function calculateMonthlyPayment(principal, annualRate, payments) {
//   const monthlyRate = annualRate / 12 / 100;
//   if (monthlyRate === 0) {
//     return principal / payments;
//   }
//   return (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -payments));
// }
// const principal = 100000;
// const annualRate = 5;
// const payments = 30 * 12;

// const monthlyPayment = calculateMonthlyPayment(principal, annualRate, payments);
// console.log(`Monthly Payment: $${ monthlyPayment.toFixed(2) }`); // Monthly Payment: $536.82

// 2 Question is here...


// var principal = 1000;
// A = P + SI
// Amount = Principal + Simple Interest
// var amount = 12000;
// var exchangeRate = 5;
// var interst = 10000;
// // var time = 1;
// // var principal = 2000;
// function convertCurrency(amount, exchangeRate) {
//   return amount * exchangeRate;
// }

// console.log(convertCurrency(12000, 5)); // 60000

// 3 Quetion is here...

// var revenue = 30000
// var costs = 5000

// function calculateProfitMargin(revenue, costs) {
//   const profit = revenue - costs;
//   return (profit / revenue) * 100; // Returns margin as percentage
// };
// var cal = calculateProfitMargin(revenue, costs);
// console.log(`My Calculation Margin is : ${cal.toFixed(3)}%`);


// 16 Question is here...
// Print the grades of students who scored above the average

// var grades = [88, 72, 95, 60, 84, 92, 70];
// var sum = 0;
// var empty = [];
// var max = grades[0];
// var min = grades[0];
// function  MaxandMin(max, min){

//   for(let data of grades){
//     if(data > max){
//          max = data;
//     }

//     if(data < min){
//         min = data;
//     }
//   }

//   for (let i = 0; i < grades.length; i++) {
//     sum += grades[i];
//     empty.push(sum);
//   }

// return [max, min];
// }
// console.log(MaxandMin(max, min)); // [95, 60]


// var data = empty.splice(6,7);
// var all = data / 7;
// console.log(all); // avarage of all grades is = 80.14285714285714

// 15 Question is here...

// const inventory = [
//   { item: "Apples", quantity: 10 },
//   { item: "Oranges", quantity: 5 },
//   { item: "Bananas", quantity: 8 },
//   { item: "Grapes", quantity: 15 },
// ];


// console.log(inventory[0].item, inventory[1].item, inventory[2].item, inventory[3].item);
// console.log(inventory[0].quantity, inventory[1].quantity, inventory[2].quantity, inventory[3].quantity);


// 17 Question is here...


// const seats = [1, 0, 0, 1, 0, 1, 0];
// var arr = [];
// var str = {};
// var seatsavailable = 0;
// for(let i = 0; i < seats.length; i++){
//    arr.push(seats[i]);
// }

// for(let seat of seats){
//   if(seat === 0){
//      seatsavailable++;
//   }
// }

// console.log( 'Seat-Available :' ,seatsavailable);


// var inc = arr.toString();
// var ava = inc.replaceAll(0, '*');
// console.log(ava);


// 4 Question is here...

/*
● 10% for income up to $10,000,
● 20% for income between $10,001 and $50,000,
● 30% for income over $50,000.
*/

// function calculateTax(income){
//   if (income <= 10000) {
//     return income * 0.10; // 10% at $800
//   } else if (income <= 50000) {
//     return (10000 * 0.10) + ((income - 10000) * 0.20); // 20% at $3000
//   } else {
//     return (10000 * 0.10) + (40000 * 0.20) + ((income - 50000) * 0.30); // 30% at $1200
//   }
// }


// console.log('$',calculateTax(8000));
// console.log('$',calculateTax(20000));
// console.log('$',calculateTax(60000));


// 5 Quetion is here...


// function getSubscriptionCost(plan){
//   let cost;
//   switch (plan.toLowerCase()){
//       case 'basic':
//       cost = "$5 per month";
//       break;

//       case 'standard':
//       cost = "$10 per month";
//       break;

//       case 'premium':
//       cost = "$20 per month";
//       break;

//       default:
//       cost = "Invalid subscription plan selected.";

//   }
// return cost;
// }

// function ResultPlan(){
//   var plan = (document.getElementById('inp1').value);

//   var data = getSubscriptionCost(plan);
//   document.getElementById('result').innerText = data;
// }


// 6 Quetion is here...


// function getRoleResponsibilities(role) {
//   let responsibilities;
//   switch (role){

//     case 'manager':
//       responsibilities = "Manager: Oversee team operations and ensure project deadlines are met.";
//       break;

//     case 'developer':
//       responsibilities = "Developer: Write code and develop software applications.";
//       break;

//     case 'designer':
//     responsibilities = "Designer: Create visual concepts and design user interfaces.";
//     break;

//     case 'analyst':
//       responsibilities = "Analyst: Analyze data and provide insights for decision - making.";
//       break;

//     default:
//       responsibilities = "Invalid role. Please enter a valid employee role.";
//   }
//   return responsibilities;
// }

// console.log(getRoleResponsibilities('manager'));
// console.log(getRoleResponsibilities('developer'));
// console.log(getRoleResponsibilities('designer'));
// console.log(getRoleResponsibilities('analyst'));

// 23. Flight Booking System...

// const passengers = [
//   { name: "Alice", flight: "A123", seat: "12A", checkedIn: true },
//   { name: "Bob", flight: "A123", seat: "14B", checkedIn: false },
//   { name: "Charlie", flight: "B456", seat: "22C", checkedIn: true },
// ];

// var data1 = [];
// var data2 = [];
// function CheckPlan(){

//   for(let data of passengers){
//      data1.push(data);
//   }
//   return;
// }

// CheckPlan();

// let val = data1.filter((ele)=>{
//  if(ele.flight === 'A123'){
//   return ele;
//  }
// }).filter(({name})=>{
//    console.log(name);
// })


// function UpdateSeatNo(){
//   for (let data of passengers) {
//     data2.push(data);
//   }
//   return;
// }
//  UpdateSeatNo();

//  var update = data2.filter(({name})=>{
//       return name;
//  }).filter((data)=>{
//      if(data.name === 'Bob'){
//       return data;
//      }
//  })

// let ind = update[0].seat;
// let convert = '15C';
// console.log(ind.replace(update[0].seat,convert));


// let passflight = passengers.filter((ele)=>{
//   if(ele.flight == 'B456'){
//     return ele;
//   }
// }).filter(({name})=>{
//   return name;
// })
// console.log(passflight[0].name);




// Question 19...

// const temperatures = [32, 35, 28, 30, 33, 31, 29]


// var max = temperatures[0];
// var min = temperatures[0];

// function Temperature(temperatures){

//   for(let data of temperatures){
//      if(data > max){
//         max = data;
//      }

//      if(data < min){
//          min = data;
//      }
//   }
//   return [max, min];
// }


// console.log(Temperature(temperatures)); // [35, 28];

// /*
// // f = c * 9 / 5 + 32

// var temp = temperatures.filter((ele)=>{
//       if(ele <= 30){
//         return ele;
//       }
// })

// console.log(temp);


// var c = 32;

// var tempre = 32 * 9 / 5 + 32;

// let message = `Fohrenhiet is : ${tempre}`;
// console.log(message);


// 13 Question is here...

// function displayPlaylist(songs) {
//   let playlist = "Your Playlist:\n";
//   for (let i = 0; i < songs.length; i++) {
//     playlist += `${ i + 1 }. ${ songs[i] }\n`;
//   }
//   return playlist;
// };
// var songs = ['Song = A', 'Song = B', 'Song = C', 'Song = D'];
// console.log(displayPlaylist(songs));


// 10 Quetion is here...

// Outputs: Total Inventory: 65

// function calculateTotalInventory(products, quantities) {
//   let totalItems = 0;
//   for (let i = 0; i < products.length; i++) {
//     totalItems += quantities[i];
//   }
//   return totalItems;
// }

// const productNames = ['Apples', 'Bananas', 'Oranges'];
// const productQuantities = [30, 20, 15];
// console.log("Total Inventory: " + calculateTotalInventory(productNames, productQuantities));


// 9 Question is here...

// function countVowels(inputString) {
//   const vowels = 'aeiouAEIOU';
//   let count = 0;
//   for (let i = 0; i < inputString.length; i++){
//     if (vowels.includes(inputString[i])){
//         count++;
//     }
//   }
//   return count;
// };

// let count = countVowels('Hare rama hare krishna');
// console.log(count);



// 24 Question is here...

// const weather = [
//   { day: "Monday", temperature: 30, condition: "Sunny" },
//   { day: "Tuesday", temperature: 25, condition: "Cloudy" },
//   { day: "Wednesday", temperature: 28, condition: "Rainy" },
//   { day: "Thursday", temperature: 32, condition: "Sunny" },
//   { day: "Friday", temperature: 29, condition: "Rainy" },
// ];

// var sum = 0;

// var data = weather.filter((ele)=>{
//   if(ele.condition == 'Sunny'){
//     return ele;
//   }
// }).map((ele, ind)=>{
//   return ele.day+ ":" + ind++;
// })

// console.log(data);


// var data1 = weather.filter((ele)=>{
//   if(ele.temperature){
//     return ele;
//   }
// }).map((ele)=>{
//    return ele.temperature;
// });

// var len =  data1.length;

// var datasum = data1.reduce((a, b)=>{
//    return a + b;
// });

// var allsum = datasum / len;
// console.log(allsum);

// let obj = { day : 'Saturday', temperature : 20, condition : 'Rainy' }
// var allpush = weather.push(obj);
// weather.forEach((e)=>{
//   console.log(e);
// });


// 15 Question is here...

// const inventory = [
//   { item: "Apples", quantity: 10 },
//   { item: "Oranges", quantity: 5 },
//   { item: "Bananas", quantity: 8 },
//   { item: "Grapes", quantity: 15 },
// ];

// var inv = inventory.push({item : 'Mangos', quantity : 5});
// console.log(inv);
// console.log(inventory);

// 18 Question is here...

// const prices = [100, 200, 150, 80, 50, 300];

// var alldis = prices.map((ele)=>{
//   return ele * 0.9;
// });
// console.log(alldis);


// var more = alldis.filter((ele)=>{
//   return ele > 100;
// });
// console.log(more);


// const inventory = [
//   { name: "Milk", quantity: 10, price: 2.5 },
//   { name: "Eggs", quantity: 30, price: 0.2 },
//   { name: "Bread", quantity: 15, price: 1.5 },
//   { name: "Butter", quantity: 5, price: 3.0 },
// ];


// function AllInventory(){

//   var allinventory = inventory.map((ele)=>{
//     return ele.quantity * ele.price;
//   })
//   return allinventory;
// }

// console.log("Total Values of Items : " , AllInventory());


// var namelowest = inventory.filter((ele)=>{
//   if(ele.name == 'Butter'){
//     return ele;
//   }
// })
// console.log("Quantity___of___Items : ", namelowest[0].quantity);

// var data__add = inventory.push({ name: "Cheese", quantity: 20, price: 2.0 });
// console.log(inventory.forEach((ele)=>{
//   console.log(ele);
// }));

// 21 Question is here...

// const students = [
//   { name: "Alice", age: 14, grades: [85, 90, 78] },
//   { name: "Bob", age: 15, grades: [88, 74, 92] },
//   { name: "Charlie", age: 14, grades: [95, 80, 85] },
// ];

// students.push({ name: "Harry", age: 15, grades: [90, 85, 50] });


// var datamap = students.map((ele)=>{
//   if(ele.grades){
//     return ele
//   }
// })
// var mapdata = datamap[0].grades;
// var mapdata1 = datamap[1].grades;
// var mapdata2 = datamap[2].grades;

// var len1 = mapdata.length;
// var len2 = mapdata1.length;
// var len3 = mapdata2.length;

// var red = mapdata.reduce((a, b)=>{
//   return a + b;
// })

// var red1 = mapdata1.reduce((a, b) =>{
//   return a + b;
// })

// var red2 = mapdata2.reduce((a, b) =>{
//   return a + b;
// })


// var ava1 = red / len1;
// var ava2 = red1 / len2;
// var ava3 = red2 / len3;

// console.log(ava1.toFixed(3) ,":", ava2.toFixed(3),":", ava3.toFixed(3));
// console.log('The Highest Average :',ava1 && ava2 && ava3);
// console.log(students);


// 22 Question is here...

// const employees = [
//   { name: "John", role: "Manager", salary: 5000 },
//   { name: "Jane", role: "Developer", salary: 4000 },
//   { name: "Sam", role: "Designer", salary: 3500 },
//   { name: "Anna", role: "Developer", salary: 4000 },
// ];


// function RoleDeveloper(){

//   var role = employees.filter((ele)=>{
//     if(ele.role === 'Developer'){
//       return ele;
//     }
//   })
//   return role;
// }

// let datafetch = RoleDeveloper();
// datafetch.forEach(element => {
//   console.log(element);
// });


// var salary_of_company = employees.map(({salary})=>{
//     return salary;
// }).reduce((a , b)=>{
//   return a + b;
// })
// console.log(salary_of_company);

// 25 Question is here...


// const guests = [
//   { name: "Alice", RSVP: true, table: 5 },
//   { name: "Bob", RSVP: false, table: null },
//   { name: "Charlie", RSVP: true, table: 3 },
// ];


// function GuestCount(){
//   var countrsvp = guests.map((ele)=>{
//     return ele;
//   }).filter((ele)=>{
//      if(ele.RSVP){
//       return ele;
//      }
//   })
//   return countrsvp;
// }

// var allguest = GuestCount();
// console.log(allguest.length);


// function WithoutTableNo(){

//   var withouttable = guests.map((ele)=>{
//     return ele;
//   }).filter((ele)=>{
//      if(ele.table == null){
//       return ele;
//      }
//   })
//  return withouttable;
// }

// var withnull = WithoutTableNo();
// console.log(withnull);


// var guestprint = guests.filter((ele)=>{
//   if(ele.RSVP != false){
//     return ele;
//   }
// })
// console.log(guestprint);


// 26 Question is here...

// const vehicle = {
//   type: "Vehicle",
//   start(){
//     return `${ this.type } started.`;
//   },
// };

// const car = Object.create(vehicle);
// car.type = 'Car';

// console.log(car.start());

// car.drive = function(){
//   return `${this.type} is driving`;
// }
// console.log(car.drive());
// console.log(car.start());

// 27 Question is here...

// class Book {
//   constructor(title, author, pages) {
//     this.title = title;
//     this.author = author;
//     this.pages = pages;
//   }
//   read() {
//     return `Reading "${ this.title }" by ${ this.author }.`;
//   }
// }

// let obj = new Book(1984, "George Orwell", 328);
// console.log(obj);
// console.log(obj.read());

// obj.getSummary = function(){
//    return `The Book was read ${this.title} of ${this.author} and all ${this.pages} pages`;
// }
// console.log(obj.getSummary());


// 28 Question is here...

// make, model, and year

//  const car = {make : 'Anna', model: '2050AC', year: 2024};

//  function Car(){
//   return `${car.make}, ${car.model}, ${car.year}`;
//  };

//  let carobj = Car();
//  console.log(carobj);

// 29 Question is here...

// const vehicle = {

//   type: "Vehicle",
//   rent() {
//     return `${ this.type } rented.`;
//   },
// };


// const Car = Object.create(vehicle);
// Car.type = 'Car';


// Car.rentDetails = function(){
//   return `${this.type} rented Successfully!`;
// };

// console.log(Car.rentDetails());


// const Bike = Object.create(vehicle);
// Bike.type = "Bike";

// Bike.rent = function () {
//   return `${ this.type } rented. Helmet included.`;
// };

// console.log(Bike.rent());



// function Truck(capacity){
//      this.type = 'Truck';
//      this.capacity = capacity;

//   Truck.prototype.cap = function(){
//      return this.type + ":" + this.capacity;
//   }
// };

// let capacity_truck = new Truck(10);
// console.log(capacity_truck.type, capacity_truck.capacity, "tons");

// 30 Question is here...

// class Employee{
//   constructor(name, salary, department){
//       this.name = name;
//       this.salary = salary;
//       this.department = department;
//   }
//   getDetails(){
//     return `Name is ${this.name} and Salary of ${this.salary} then Department is : ${this.department}`;
//   }
// };

// class Manager extends Employee{
//   constructor(name, salary, department, teamSize){
//     super(name, salary, department);
//     this.teamSize = teamSize;
//   }

//   getDetails(){
//     return `${this.name} ${this.salary} ${this.department} ${this.teamSize}`;
//   }
// }


// class Intern extends Employee{
//   constructor(name, salary, department,duration, teamSize) {
//     super(name, salary, department, teamSize);
//     this.duration = duration;
//     this.teamSize = teamSize;
//   }

//   getDetails() {
//     return `${ this.name } ${ this.salary } ${ this.department } ${this.duration} ${this.teamSize}`;
//   }
// }


// let data_detail = new Employee('Abhishek', 25000, 'Developer');
// console.log(data_detail.getDetails());

// let data_detail1 = new Manager('Abhishek', 25000, 'Developer', 2000);
// console.log(data_detail1.getDetails());

// let interndata = new Intern('Abhishek', 60000, 'Developer', 6, 2000);
// console.log(interndata.getDetails());



// const empobj = Object.create(Employee);
// const manager = Object.create(Employee);

// empobj.name = 'Alice';
// empobj.salary = 50000;
// empobj.department = 'HR';

// manager.name = 'Bob';
// manager.salary = 55000;
// manager.department = 'Sales';
// manager.teamSize = 10

// var datashow1 = new Employee(empobj.name, empobj.salary, empobj.department);
// console.log(datashow1.getDetails());

// var datashow2 = new Manager(manager.name, manager.salary, manager.department, manager.teamSize);
// console.log(datashow2.getDetails());


// 31 Question is here...


// class MenuItem{
//   constructor(name, price){
//     this.name = name;
//     this.price = price;
//   }

//   getDetails(){
//     return `Resturant name is ${this.name} and It's Price : ${this.price}`;
//   }
// };

// class Beverage extends MenuItem{
//   constructor(name, price, size){
//     super(name, price);
//     this.s = size;
//   }

//   getDetails(){
//     return  `${this.name}${this.price}${this.s}`;
//   }
// }


// class FoodItem extends MenuItem{
//   constructor(name, price, size, spicy){
//              super(name, price, size);
//              this.s = size
//              this.spi = spicy;
//   }
//   getDetails(){
//     return `This Resturant name is ${this.name}, price of food ${this.price} and size of pizza ${this.s} size after then they want to spicy Pizza ${this.spi}`;
//   }
// }

// class Dessert extends MenuItem{
//   constructor(name, price, size, spicy, calories){
//          super(name, price);
//          this.s = size
//          this.spi = spicy
//          this.calorie = calories;
//   }

//   getDetails(){
//     return `Name : ${this.name} || Price : ${this.price} || Size : ${this.s} || spicy : ${this.spi} || calories : ${this.calorie} Kcal`;
//   }
// }


// let latte = new Beverage('Latte', 5, 'Large');
// console.log(latte.getDetails());


// let Spaghetti = new FoodItem('Spaghetti', 5, 'Large', true);
// console.log(Spaghetti.getDetails());

// let chocolate = new Dessert('Alexa', 1200, 'Large', true, 3000);
// console.log(chocolate.getDetails());


// 32 Question is here...


// const tasks = [
//   function (){console.log("Task 1: Cleaning up workspace");},
//   function (){console.log("Task 2: Preparing resources");},
//   () => console.log("Task 3: Starting execution"),
// ];



// tasks.push(function(){
//   console.log("Task 4: Completing process")
// })
// tasks.forEach((ele)=>
// {
//   console.log(ele.call());

// })
// tasks.push((file) => console.log(`task 5 : proccess ${ file}`)
// )
// tasks[tasks.length-1]('abhishek')


// 33 Question is here...

// const products = [
//   { name: "Laptop", price: 1000, category: "Electronics" },
//   { name: "Shirt", price: 50, category: "Clothing" },
//   { name: "Phone", price: 800, category: "Electronics" },
//   { name: "Shoes", price: 120, category: "Clothing" },
// ];
// //  data of only  Electronics...
// var datafilter = products.filter((ele)=> ele.category == 'Electronics').forEach((ele)=>console.log(ele)
// );
// products.map(({name})=>{console.log(name)});
// //  data of clothing category and price in below 100...
// products.filter((ele) => ele.category == "Clothing" && ele.price <= 100).forEach((ele) => console.log(ele))

// 36 Question is here...

// async function placeOrder(order) {
//   let res = new Promise((resolve) => {
//     setTimeout(() => resolve(`Order placed: ${ order }`), 1000);
//   });

//   let data = await res
//   console.log(data);

// }
// async function processPayment(order) {
//   let res1 = new Promise((resolve, reject) => {
//     setTimeout(() => {
//       (order === "") ? reject("Payment failed") : resolve(`Payment processed for ${ order }`);

//     }, 3000);
//   });

//   let data1 = await res1;
//   console.log(data1);

// }
// async function shipOrder(order) {
//   let res2 = new Promise((resolve) => {
//     setTimeout(() => resolve(`Order shipped: ${ order }`), 2000);
//   });

//   let data2 = await res2;
//   console.log(data2);

// }

// placeOrder('Malawa Mil, Indore');
// processPayment('Phone');
// shipOrder(20000);


// function placeOrder(order) {
//   return new Promise((resolve) => {
//     setTimeout(() => resolve(`Order placed: ${ order }`), 3000);
//   });
// }
// function processPayment(order) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (order === "Laptop") reject("Payment failed for Laptop");
//       else resolve(`Payment processed for ${ order }`);
//     }, 2000);
//   });
// }
// function shipOrder(order) {
//   return new Promise((resolve) => {
//     setTimeout(() => resolve(`Order shipped: ${ order }`), 1000);
//   });
// }

// let placedata1 = placeOrder('Phone')
// let paydata1 = processPayment(1000)
// let shipdata1 = shipOrder('Indore');

// placedata1.then((ele)=>{
//   console.log(ele);
// }).catch((err)=>{
//    console.log('Error :', err);
// }).finally(()=>{
//   console.log("Order process complete");
// })

// paydata1.then((ele) => {
//   console.log(ele);
// }).catch((err) => {
//   console.log('Error :', err);
// }).finally(()=>{
//   console.log("Order process complete");
// })

// shipdata1.then((ele) => {
//   console.log(ele);
// }).catch((err) => {
//   console.log('Error :', err);
// }).finally(()=>{
//   console.log("Order process complete");
// })

// let placedata = placeOrder('Phone')
// let paydata = processPayment(1000)
// let shipdata = shipOrder('Indore');

// placedata.then((ele)=>{
//   console.log(ele);
// }).catch((err)=>{
//    console.log('Error :', err);
// })

// paydata.then((ele) => {
//   console.log(ele);
// }).catch((err) => {
//   console.log('Error :', err);
// })

// shipdata.then((ele) => {
//   console.log(ele);
// }).catch((err) => {
//   console.log('Error :', err);
// })

// 37 Question is here...

// function checkAvailability(roomType) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (roomType === "Suite") reject("Suite is unavailable");
//       else resolve("Room available");
//     }, 1000);
//   });
// }
// function confirmBooking(roomType) {
//   return new Promise((resolve) => {
//     setTimeout(() => resolve(`Booking confirmed for ${ roomType }`), 1500);
//   });
// }

// async function checkAvailability(roomType) {
//   let data1 =  new Promise((resolve, reject) => {
//     setTimeout(() => {
//       (roomType === "Suite") ? reject("Deluxe Room is unavailable") : resolve("Room available");
//     }, 1000);
//   });

//   let res1 = await data1;
//   console.log(res1);

// }
// async function confirmBooking(roomType) {
//   let data2 = new Promise((resolve) => {
//     setTimeout(() => resolve(`Booking confirmed for ${ roomType }`), 2000);
//   });

// let res2 = await data2;
// console.log(res2);

// };

// checkAvailability('Delux');
// confirmBooking('Laxury Room');



// let checkdata = checkAvailability('Delux');
// let confirmdata = confirmBooking('Laxury Type Room');

// checkdata.then((then)=>{
//   console.log('Then Block :', then);
// }).catch((err)=>{
//   console.log('Error :', err);
// });

// confirmdata.then((then)=>{
//   console.log('Then Block :', then);
// }).catch((err)=>{
//   console.log('Error in Type :', err);
// });

// 38 Question is here...

// const employees = [
//   { name: "Alice", salary: 4000},
//   { name: "Bob", salary: 3000 },
//   { name: "Charlie", salary: 5000 },
//   { name: "Dave", salary: 2500 },
// ];

// employees.map((ele)=> ele.salary * 10 / 100).forEach((ele)=> console.log(ele));

// var data = employees.map(({salary})=> salary);
// let res = data.reduce((a, b)=>{
//   return a + b;
// });
// console.log(res);

// var data = employees.find((data)=>{
//   return data.salary == 4000;
// });
// console.log(data);

// 39 Question is here...

// const scores = [85, 92, 78, 88, 76, 95];

// let data = scores.every((data)=>{
// return data < 50;
// });
// console.log(data);

// let somedata = scores.some((ele)=>{
//   return ele > 90;
// });
// console.log(somedata);

// let reducedata = scores.reduce((a, b)=> {
//   return a + b;
// });
// console.log(reducedata);

// 40 Question is here...

// const menu = [
//   { item: "Pasta", price: 12 },
//   { item: "Burger", price: 8 },
//   { item: "Salad", price: 6 },
//   { item: "Steak", price: 15 },
// ];

// let data = menu.sort((a , b)=>{
//   return a.price - b.price
// });
// console.log(data);


// const fun = (a, b)=>{

//   if(a.item < b.item){
//     return -1;
//   }else if(a === b){
//     return 0;
//   }else{
//     return 1;
//   }

// };
// let data1 = menu.sort(fun);
// console.log(data1);

// let data2 = menu.filter((ele)=>{
//   return ele.price < 10;
// }).sort();
// console.log(data2);

// 41 Question is here...

// function createToDoList(){
//   let tasks = [];
//   return {
//         addTask : function(task){
//         tasks.push(task);
//   },

//     viewTasks : function(){
//       tasks.forEach((ele, i)=>{
//         console.log(i+1,ele);
//       })
//     }
//   }
// };

// let view = createToDoList();
// view.addTask("Buy groceries");
// view.addTask('Clean the house');
// view.viewTasks();

// 42 Question is here...

// // Print of Price + Rate = 105
// const calculateTax  = (rate)=> (price)=> price + price * rate;
// let data = calculateTax(0.05)(100);
// console.log(data);

// // Print of Message Data
// const formatString = (prefix) =>(message)=> console.log(prefix, message);

// formatString('Error :')('File not Found');

// 43 Question is here...

// const user = {
//   name: "Alice",
//   balance: 1000,
// };

// function processPayment(amount) {

//   console.log(`${ this.name } paid $${ amount }.`);
//   this.balance -= amount;
// };

// const alicePayment = processPayment.bind(user);
// alicePayment(200); // 2
// console.log('Remaining balance :', user.balance);

// // 45 Question is here...

// let data = document.getElementById('cart');
// const tableData = Array.from(data.rows).find(ele => ele.cells[0].innerText.trim() == 'Laptop');
// if (tableData) {
//   let data = tableData.cells[1].innerText.trim();
//   console.log('Laptop Quantity :', data);
// }
// const smartphone = Array.from(data.rows).find(ele => ele.cells[0].innerText.trim() == 'Smartphone');
// console.log(smartphone);
// if (smartphone) {
//   const addButton = smartphone.querySelector("#a-btn1");
//   addButton.addEventListener("click", () => {
//     const quantityCell = smartphone.cells[1];
//     const currentQuantity = parseInt(quantityCell.textContent.trim());
//     quantityCell.textContent = currentQuantity + 1;
//     console.log(currentQuantity + 1);
//   });
// };
// if (tableData) {
//   const addButton = tableData.querySelector("#r-btn2");
//   addButton.addEventListener("click", () => {
//     const quantityCell = tableData.cells[1];
//     const currentQuantity = parseInt(quantityCell.textContent.trim());
//     let data = quantityCell.textContent = currentQuantity - 1;
//     if (data === 0) {
//       addButton.disabled = true;
//     };
//   });
// };

// 46 Question here...

// function Display(description, amount){
//   let datatable = document.querySelector('#list tbody');
//   let trcell = document.createElement('tr');
//   let tdcell = document.createElement('td');
//   let td1cell = document.createElement('td');
//   tdcell.innerHTML = description;
//   trcell.appendChild(tdcell);
//   td1cell.innerHTML = `$ ${amount}`;
//   trcell.appendChild(td1cell);
//   datatable.appendChild(trcell);
// };
//  Display("Groceries", 50);
//  Display("Electricity Bill", 100); 
// let totalData = document.querySelectorAll('#list tbody tr').length;
// console.log(totalData);

// 47 Question is here...

// let inp = document.querySelector('#inp');
// let data = document.getElementById('count');

// inp.addEventListener('input', ()=>{
//   data.textContent = `${inp.value.length} / 100`;
// })

// 48 Question is here...

// const employees = [
//   { id: 1, name: "Alice", department: "Engineering", salary: 60000 },
//   { id: 2, name: "Bob", department: "Sales", salary: 50000 },
//   { id: 3, name: "Charlie", department: "Engineering", salary: 70000 },
//   { id: 4, name: "David", department: "Marketing", salary: 55000 }
// ];

// let datafind = employees.filter(ele => ele.department == 'Engineering');
// console.log(datafind);

// let totalSal = employees.map(({salary})=>{
//   return salary;
// }).reduce((a, b)=>{
//   return a + b;
// });
// console.log(totalSal);

// let decending =  employees.map(ele => {return ele}).sort((a, b)=> b.salary - a.salary);
// console.log(decending);

// // id: 5, name: "Eva", department: "Sales", salary: 62000.

// employees.push({ id: 5, name: "Eva", department: "Sales", salary: 62000 });
// console.log(employees);

// 49 Question is here...

// let form = document.querySelector('#formData');
// form.addEventListener('submit', (e)=>{
//   let inp = document.getElementById('inp').value;
//   let err = document.getElementById('err');
//   console.log(inp);
//   let pattern = /^[a-z0-9]+$/;
//   if (!pattern.test(inp)){
//      err.innerText = 'Invalid UserName';
//      err.style.color = 'red';
//      e.preventDefault();
//   }else{
//      err.innerText = 'Valid UserName!';
//      err.style.color = 'red';
//   }
// });

// 50 Question is here...

// let mainString = "Welcome to JavaScript programming!";
// let subString = "JavaScript";

// let datacheck = mainString.includes(subString);
// if(datacheck){
//    console.log('Found!');
   
// }else{
//   console.log('Not Found');
  
// }










