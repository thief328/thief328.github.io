// HTML에서 시계가 들어갈 h2 태그를 끌어옵니다.
const clock = document.querySelector("#clock");

function getClock() {
    const date = new Date(); // 자바스크립트에 내장된 날짜/시간 객체를 불러옵니다.
    
    // 시, 분, 초를 가져오되, 숫자가 1자리수일 경우 앞에 '0'을 붙여 2자리로 맞춰줍니다.
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");
    
    // HTML 화면(innerText)에 시간을 띄워줍니다.
    clock.innerText = `${hours}:${minutes}:${seconds}`;
}

// 웹사이트가 새로고침 되자마자 시계가 바로 보이도록 함수를 한 번 즉시 실행합니다.
getClock(); 

// 1초(1000밀리초)마다 getClock 함수를 반복해서 실행합니다.
setInterval(getClock, 1000);