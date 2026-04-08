const hour = document.querySelector(".h"); // Часовая стрелка
const min = document.querySelector(".m"); // Минутная стрелка
const sec = document.querySelector(".s"); // Секундная стрелка
const numberHour = document.querySelector(".hours"); // Часы в цифрах
const numberMin = document.querySelector(".minutes"); // Минуты в цифрах

// рекурсия это функция которая вызывает саму себя внутри себя

// new Date() - это функция которая возвращает текущую дату и время
// getHours() - это метод который возвращает текущий час
// getMinutes() - это метод который возвращает текущие минуты
// getSeconds() - это метод который возвращает текущие секунды
function clock() {
  let time = new Date();
  let hours = time.getHours() * 30;
  let minutes = time.getMinutes() * 6;
  let seconds = time.getSeconds() * 6;

  hour.style.transform = `rotate(${hours}deg)`;
  hour.style.transition = "1s linear";
  min.style.transform = `rotate(${minutes}deg)`;
  min.style.transition = "1s linear";
  sec.style.transform = `rotate(${seconds}deg)`;
  sec.style.transition = "1s linear";

  numberHour.innerHTML =
    time.getHours() < 10 ? `0${time.getHours()}` : time.getHours();
  numberMin.innerHTML =
    time.getMinutes() < 10 ? `0${time.getMinutes()}` : time.getMinutes();

  setTimeout(() => clock(), 1000);
}
clock();

// setTimeout - это функция которая вызывает функцию через определенное время один раз
// setInterval - это функция которая вызывает функцию через определенное время постоянно
// если setTimeout или setInterval положить в переменную
// то мы можем очистить таймер и остановить его выполнение
// clearInterval();  - очищает таймер
// clearTimeout(clock);  - очищает таймер




const tabLink = document.querySelectorAll(".tabsItem");
const tabsContent = document.querySelectorAll(".tabsContentItem");

tabLink.forEach((item, i, arr) => {
  item.addEventListener("click", () => {

    arr.forEach((item, ix) => {
      console.log(item, ix);
      //   console.log(item.classList);
        item.classList.remove("active");
        tabsContent[ix].classList.remove("active");
    });
    item.classList.add("active");
    tabsContent[i].classList.add("active");
  });
});

const btn = document.querySelector(".stopwatch__btn");

const s = document.querySelector(".stopwatch__seconds");
const m = document.querySelector(".stopwatch__minutes");
const h = document.querySelector(".stopwatch__hours");

let secNum = 0;
let minNum = 0;
let hourNum = 0;

let timer = null;
let isRun = false;

function runStopwatch() {
  timer = setTimeout(() => {
    secNum++;

    if (secNum >= 60) {
      secNum = 0;
      minNum++;
    }

    if (minNum >= 60) {
      minNum = 0;
      hourNum++;
    }

    s.innerHTML = secNum;
    m.innerHTML = minNum;
    h.innerHTML = hourNum;

    runStopwatch(); 
  }, 1000);
}

btn.addEventListener("click", () => {
  if (!isRun) {
    runStopwatch();
    btn.innerHTML = "stop";
    isRun = true;
  } else {
    clearTimeout(timer);
    btn.innerHTML = "start";
    isRun = false;
  }
});

