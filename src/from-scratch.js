// Create callback functions for Higher-Order Functions:
const logEachValue = (val) => { 
  val.forEach((v,i)=>{console.log(`Value: ${v}, index: ${i}.`)})
};
const makePeopleHappy = (arr) => { 
  arr.forEach((el)=>{el.isHappy=true})
};

const getEvenNumbers = (arr) => {
  return arr.filter((el)=>el%2==0)
 };

const doubleEveryNumber = (arr) => {
  return arr.map((el)=>el*2)
 };

const convertToBooleans = (arr) => {
  return arr.map((el)=>!!el)
 };

// Create your own Higher Order Functions:
const myForEach = (arr,callback) => {
for(let i=0;i<arr.length;i++){
  callback(arr[i])
}
 };

const myMap = ([...arr],callback) => {
for(let i=0;i<arr.length;i++){
  arr[i]=callback(arr[i],i)
}
return arr
 };

const myFilter = (arr,callback) => {
  let allow =[]
for(let i=0;i<arr.length;i++){
  callback(arr[i])?allow.push(arr[i]):''
}
  return allow
 };

const myFind = (arr,callback) => {
  for(let i=0;i<arr.length;i++){
  if (callback(arr[i])) return arr[i]
}
 };

// Use Array.sort() and provide the correct callback sorting function:
module.exports = {
  logEachValue,
  makePeopleHappy,
  getEvenNumbers,
  doubleEveryNumber,
  convertToBooleans,
  myForEach,
  myMap,
  myFind,
  myFilter,
};
