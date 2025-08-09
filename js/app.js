//1-task
function addToEnd(arr, value) {
  arr.push(value); 
  return arr;     
}
console.log(addToEnd(["Malibu", "Monza", "BYD"], "Gentra")); 

//2-task
function removeLast(arr) {
  return arr.pop(); 
}

console.log(removeLast(["Malibu", "Monza", "BYD"])); 

//3-task
function addToStart(arr, value) {
  arr.unshift(value);
  return arr;        
}

console.log(addToStart(["Malibu", "Monza", "BYD"], "Gentra"));

//4-task
function removeFirst(arr) {
  arr.shift();  
  return arr;    }
console.log(removeFirst(["Malibu", "Monza", "BYD"]));

//5-task
function cleanString(str) {
  return str.trim(); 
}

console.log(cleanString("   Tozalandi   ")); 

//6-task
function scream(str) {
  return str.toUpperCase(); 
}

console.log(scream("sekinroq qichqiring"));

//7-task
function hasValueorNot(arr, value) {
  return arr.includes(value); 
}

console.log(hasValueorNot(["Malibu", "Monza", "BYD"], "Gentra")); 

//8-task

function startsWithA(str) {
  return str.startsWith("a"); 
}

console.log(startsWithA("Malibu"));  //albatta xato😂

//9-task
function containsApple(arr) {
  return arr.includes("apple"); 
}

console.log(containsApple(["banana", "apple", "orange"])); 

//10-task
function getKeys(obj) {
  return Object.keys(obj); 
}

console.log(getKeys({ name: "Ali", age: 15, city: "Tashkent" }));
 
//11-task
function getValues(obj) {
  return Object.values(obj); 
}

console.log(getValues({ name: "Xumoyun", age: 16, city: "Fergana" }));

//12-task
function removeSpaces(str) {
  return str.replaceAll(" ", ""); 
}

console.log(removeSpaces("Malibu"));

//13-task
function reverseArr(arr) {
  return arr.reverse(); 
}

console.log(reverseArr([1, 2, 3, 4, 5, 6, 7, 8, 9]));

//14-task
function objectToEntries(obj) {
  return Object.entries(obj); 
}

console.log(objectToEntries({ name: "Fayzullo", age: 99 }));

//15-task
function hasAdmin(obj) {
  return obj.hasOwnProperty("admin");
}
console.log(hasAdmin({ name: "Vali" }));

//16-task
function lastThree(str) {
  return str.slice(-3);
}

console.log(lastThree("Dollar")); 

//17 ni tashab keatmz

//18-task
function addComma(str) {
  return str.replaceAll(" ", ", ");
}

console.log(addComma("MAlibu Xl Max"));   

//19-task
function findBanana(arr) {
  return arr.lastIndexOf("banana");
}

console.log(findBanana(["apple", "banana", "cherry", "orange"]));

//20-task
function sliceMiddlepart(arr) {
  return arr.slice(2, 6); 
}

console.log(sliceMiddlepart([0, 1, 2, 3, 4, 5, 6, 7]));

//21-task
function shortenJS(str) {
  return str.replaceAll("javascript", "JS");
}

console.log(shortenJS("javascript oson dep oylama, javascript hali seni koop qiynaydi:)"));

