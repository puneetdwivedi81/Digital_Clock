
    // Get saved time or start from 0
    let haurs = parseInt(localStorage.getItem("haurs")) ;
    let minute = parseInt(localStorage.getItem("minute")) ;
    let second = parseInt(localStorage.getItem("second"));

    let timeFirst = document.querySelector('#time-first');
    let timeSecond = document.querySelector('#time-second');
    let timeThird = document.querySelector('#first-span');

    // function updateDisplay() {
      timeFirst.innerHTML = ` ${haurs.toString().padStart(2, '0')}`;
      timeSecond.innerHTML = `${minute.toString().padStart(2, '0')}`;
      timeThird.innerHTML =`${second.toString().padStart(2, '0')}`;
    // }

    function DigitalClock() {
      second++;
      if (second >= 60) {
        minute++;
        second = 0;
      }
      if (minute >= 60) {
        haurs++;
        minute = 0;

      }


      timeFirst.innerHTML = ` ${haurs.toString().padStart(2, '0')}`;
      timeSecond.innerHTML = `${minute.toString().padStart(2, '0')}`;
      timeThird.innerHTML =`${second.toString().padStart(2, '0')}`;

      localStorage.setItem("haurs", haurs);
      localStorage.setItem("minute", minute);
      localStorage.setItem("second", second);

    }


    setInterval(DigitalClock, 1000);



// DigitalClock();






// // let haurs=0;
// // let minute=0;

// // let second=0;
// let timeFirst =document.querySelector('#time-first');
// // timeFirst.innerHTML=`${haurs.toString().padStart('2',0)}`
// console.log(timeFirst);

// let timeSecond=document.querySelector('#time-second');
// // timeSecond.innerHTML=`${minute.toString().padStart('2',0)}`
// console.log(timeSecond);

// let timeThird=document.querySelector('#first-span');
// // timeThird.innerHTML=`${second.toString().padStart('2',0)}`
// console.log(timeThird);



// function DigitalClock(){
// let now=new date();
// let haurs=now.getHours();
// let minute=now.getMinutes();

// let second=now.getSeconds();
//     // second++;
//     // if(second>=60){
//     //     minute++;
//     //     second=0;
//     // }
//     // if(minute>=60){
//     //     haurs++;
//     //     minute=0;

//     // }

// timeFirst.innerHTML=`${haurs.toString().padStart('2',0)}`
// timeSecond.innerHTML=`${minute.toString().padStart('2',0)}`
// timeThird.innerHTML=`${second.toString().padStart('2',0)}`

// }

// // update();

// setInterval(DigitalClock,1000);

// DigitalClock();