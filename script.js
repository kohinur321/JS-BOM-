// // location
// console.log(location);

// // // location
// console.log(location.href);

// // location
// console.log(location.hostname);

// // location
// console.log(location.host);

// // location
// console.log(location.port);

// // location
// console.log(location.protocol);

// console.clear();
// var locationDM=document.querySelector(".location");
// var p1=locationDM.children[0];
// p1.textContent=location.href;

// var p2=locationDM.children[1];
// p2.textContent=location.port;

// var p3=locationDM.children[2];
// p3.textContent=location.pathname;

// var p4=locationDM.children[3];
// p4.textContent=location.host;

// var button=document.getElementById("btn");
// button.addEventListener("click", function(){
//     location.assign("https://chatgpt.com/c/68a92503-c99c-8326-aeb5-94ac070e0d92")
// })

// function deletef(){
// let value=confirm("Are you want to deleted");
// }
// if(value){
//     console.log("Deleted");
// }else{
//         console.log("Not Deleted");
// }
// deletef();

// function deletef(){
//     let value = confirm("Are you want to deleted");

//     if(value){
//         console.log("Deleted");
//     }else{
//         console.log("Not Deleted");
//     }
// }

// deletef();

// // setTimeout
// setTimeout(function(){
//     console.log("as")
// }, 2000);

// // setTimeout
// setInterval(function(){
//     console.log("1")
// }, 2000);

//const saveBtn=document.querySelector('.save-btn');
//const msg=document.querySelector('.msg');

// saveBtn.addEventListener('click', count);

// function count(){
//   let count=1;
//   msg.textContent=count;
//   setInterval(()=>{
// count++;
//  msg.textContent=count;
//   }, 1000);
// }

// time
// const saveBtn = document.querySelector('.save-btn');
// const msg = document.querySelector('.msg');

// function saveClock(){
//     let date = new Date();
//     let hours = date.getHours();
//     let minutes = date.getMinutes();
//     let seconds = date.getSeconds();

//     let time = hours + ":" + minutes + ":" + seconds;
//     msg.textContent = time;
// }

// saveBtn.addEventListener('click', function(){
//     saveClock(); 
//     setInterval(saveClock, 1000);
// });


// // throw
// document.querySelector("#btn").addEventListener('click', function(){
//    var num= document.querySelector("#abc").value;
//    console.log(num);
//    try{
//     if(num<5){
//      throw "input is too low"
//     }else if(num>10){
//        throw "input is too high"  
//     }
//    }catch(err){
//        console.log(err); 
//     }
// });
