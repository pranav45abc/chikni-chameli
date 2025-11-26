/*const profile = {
    username: "pranav_gurjar45",
    age: 20,
    followers: 250,
    following: 300, 
    isFolllow: false,
}


let obj = {
    item: "bat",
    price: 12000,
    company: "ceat",
};
let output = `the price of ${obj.item} is ${obj.price} and the company is ${obj.company} `;
console.log(output);

let str1 = "Gyan";
let str2 = "Ganga";
console.log(str1.concat(str2));
console.log(str1.slice(0,2));
console.log(str1.replace("Gyan","Global"));
console.log(str1.charAt(3)); */

//let str1 = prompt("enter your full name : ");
//console.log(`@${str1}${str1.length}`);

/*let worldCup11 = ["Rohit","Gill","Kohli","Iyer","Rahul","Jadeja","Hardik","Kuldeep","Bumrah","Siraj","Shami"];
console.log(worldCup11);
console.log(worldCup11.length);
console.log(worldCup11[0]);*/

/*let size = 6;
let marks = [85,97,44,37,76,60];
let sum = 0;
for(let val of marks) {
sum+=val;

}
console.log(sum/size);*/

/*let itemPrice = [250,645,300,900,50];
let discount = 0;
for(let val  of itemPrice) {
    discount = (itemPrice*10)/100;
    val=val-discount;

} */

    let marvel = ["Ironman","Spiderman","THOR",];
    marvel.push("Black Widow", "Dr Strange");
    console.log(marvel);
    let deletedItems = marvel.pop();
    console.log(marvel);
    console.log(deletedItems);
    marvel.unshift("PranavMAN");
    console.log(marvel);

    let semMarks = [97,98,90,95];
    let semSGPA = [9,9,8,10];
    let semCGPA = [9,10,10,8];
   let result = semMarks.concat(semSGPA);
   console.log(result);
   console.log(result.shift());
   console.log(marvel.splice(1,2,"MOTUMAN"));
   

    



