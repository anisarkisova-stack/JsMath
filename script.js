//1
// let num = 127;
// let sqrtResult = Math.sqrt(num);
// console.log(Math.round(sqrtResult));

//2
// console.log(Math.round(Math.random() * 50 + 1));

//3
// let num = 56.23;
// let powerResult = Math.pow(num, 2);
// let truncResult = Math.trunc(powerResult);
// console.log(truncResult);

//4
// let bigNum = 98;
// let isBig = bigNum > 100;
// console.log(isBig);

//5
// let num = 35;
// let notBetween = (num > 10 && num < 50);
// console.log(notBetween);

//6
// let gender = 'female';

// if (gender === 'female') {
//     console.log('მდედრობითი სქესი');
// } else if (gender === 'male') {
//     console.log('მამრობითი სქესი');
// } else {
//     console.log('გაურკვეველი სქესი');
// }

//7
// let animal = 'სპილო';
// let message = animal == 'სპილო' ? 'ეს ცხოველი საპილო არაა' : 'ეს ცხოველი სპილოა';
// console.log(message);

//8
// let num1 = 99;
// let num2 = 19;
// let comparison = num1 > num2 ? 'num1 მეტია num2-ზე' : num1 < num2 ? 'num1 ნაკლებია num2-ზე' : 'num1 ტოლია num2-ის';
// console.log(comparison);

//9
// let month = 5;

// if ((month > 0 && month < 3) || month === 12) {
//     console.log('ზამთარია');
// } else if (month >= 3 && month < 6) {
//     console.log('გაზაფხულია');
// } else if (month >= 6 && month < 9) {
//     console.log('ზაფხულია');
// } else if (month >= 9 && month < 12) {
//     console.log('შემოდგომაა');
// } else {
//     console.log('არასწორი თვე');
// }

//10
// let season = 'winter';

// switch(season) {
//     case 'winter':
//         console.log('ზამთარია');
//         break;
//     case 'spring':
//         console.log('გაზაფხულია');
//         break;
//     case 'summer':
//         console.log('ზაფხულია');
//         break;
//     case 'autumn':
//         console.log('შემოდგომაა');
//         break;
//     default:
//         console.log('წლის პერიოდი არაა განსაზღვრული');
// }

//11
// let clock = 23;

// if (clock >= 0 && clock < 12) {
//     dayPeriod = 'AM - დღე-ღამის პირველი პერიოდია';
// } else {
//     dayPeriod = 'PM - დღე-ღამის მეორე პერიოდია';
// }
// console.log(dayPeriod);

//12
// let clock = 23;
// let dayPeriod;

// clock >= 0 && clock < 12 ? dayPeriod = 'AM - დღე-ღამის პირველი პერიოდია' : dayPeriod = 'PM - დღე-ღამის მეორე პერიოდია';

// console.log(dayPeriod);

//13
// let string = 'example text';
// let maxLength = 100;

// string.length > maxLength 
// ? console.log('ტექსტის სიგრძე აჭარბებს დაშვებულ ნორმას') : console.log('ტექსტის სიგრძე დაშვებული ნორმის ფარგლებშია');

//14
// let arr = [-7, 55.4, 33, 102];

// if (arr.length > 10) {
//     console.log('ეს მასივი ვერ დამუშავდება, მისი სიგრძე აჭარბებს დაშვებულ ნორმას');
// } else {
//     let sum = 0;
//     for (let i = 0; i < arr.length; i++) {
//         sum += arr[i];
//     }
//     console.log(sum);
// }

//15
// let phone = '+995 551 169 534';

// if (phone.slice(0, 4) === '+995') {
//     console.log('ეს ქართული ტელეფონის ნომერია');
// } else {
//     console.log('ეს არ არის ქართული ტელეფონის ნომერი');
// }

//16
// let phone = '+995 551 169 534';
// let myPhone = '551 169 534';
// let myPhoneIndex = phone.substr(5, 3);

// let indexOfBeeline = ['568', '571', '574', '579', '592', '597'];

// if (indexOfBeeline.includes(myPhoneIndex)) {
//     alert(`${phone} - ბილაინის ნომერია`);
// } else {
//     alert(`${phone} - გაურკვეველი ოპერატორის ნომერია`);
// }

//17
// let indexOfMagti = ['599', '511', '551', '591', '595', '596', '598'];
// let indexOfSilknet = ['577', '593', '555', '557', '558', '514', '570'];
// let indexOfBeeline = ['568', '571', '574', '579', '592', '597'];

// let myPhone = prompt('შეიყვანეთ ტელეფონის ნომერი:');
// let myPhoneIndex = myPhone.substring(0, 3);

// if (indexOfMagti.includes(myPhoneIndex)) {
//     alert(`${myPhone} - მაგთის ნომერია`);
// } else if (indexOfSilknet.includes(myPhoneIndex)) {
//     alert(`${myPhone} - სილქნეტის ნომერია`);
// } else if (indexOfBeeline.includes(myPhoneIndex)) {
//     alert(`${myPhone} - ბილაინის ნომერია`);
// } else {
//     alert(`${myPhone} - გაურკვეველი ოპერატორის ნომერია`);
// }

//18
// const delayedNotification = function() {
//     setTimeout(function() {
//         console.log('თქვენი შეკვეთა შესრულებულია');
//     }, 2000);
// }

// delayedNotification();

//19
// let timerId = setInterval(() => alert('პროცესი ჯერ არ დასრულებულა'), 1000);

// setTimeout(() => {
//     clearInterval(timerId);
//     alert('პროცესი დასრულებულია');
// }, 10000);

