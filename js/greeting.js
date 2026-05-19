// HTML에서 필요한 요소들을 자바스크립트로 끌어옵니다.
const loginForm = document.querySelector("#login-form");
const loginInput = document.querySelector("#login-form input");
const greeting = document.querySelector("#greeting");

// 반복해서 사용되는 문자열은 오타 방지를 위해 대문자 변수로 고정해 둡니다.
const HIDDEN_CLASSNAME = "hidden";
const USERNAME_KEY = "username";

// 2. 사용자가 이름을 입력하고 엔터를 쳤을 때 실행되는 함수
function onLoginSubmit(event) {
    event.preventDefault(); // 브라우저가 새로고침되는 기본 동작을 막아줍니다.
    loginForm.classList.add(HIDDEN_CLASSNAME); // 입력 폼을 다시 숨깁니다.
    
    const username = loginInput.value; // 입력한 이름을 변수에 저장합니다.
    localStorage.setItem(USERNAME_KEY, username); // 브라우저 메모리(로컬 스토리지)에 이름을 기억시킵니다.
    
    paintGreetings(username); // 화면에 인사말을 띄우는 함수를 실행합니다.
}

// 3. 화면에 인사말을 그려주는(보여주는) 함수
function paintGreetings(username) {
    greeting.innerText = `Hello ${username}`; // h1 태그 안에 텍스트를 넣습니다.
    greeting.classList.remove(HIDDEN_CLASSNAME); // 숨겨져 있던 h1 태그를 화면에 보이게 합니다.
}

// 1. 가장 먼저 실행되는 부분: 로컬 스토리지에 저장된 이름이 있는지 확인합니다.
const savedUsername = localStorage.getItem(USERNAME_KEY);

if (savedUsername === null) {
    // 저장된 이름이 없다면 폼을 보여주고 입력을 기다립니다.
    loginForm.classList.remove(HIDDEN_CLASSNAME);
    loginForm.addEventListener("submit", onLoginSubmit);
} else {
    // 이미 저장된 이름이 있다면 폼을 보여주지 않고 바로 인사말을 띄웁니다.
    paintGreetings(savedUsername);
}