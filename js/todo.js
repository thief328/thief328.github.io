const toDoForm = document.getElementById("todo-form");
const toDoInput = document.querySelector("#todo-form input");
const toDoList = document.getElementById("todo-list");

const TODOS_KEY = "todos";

// 할 일들을 모아둘 빈 배열(리스트)을 만듭니다. 나중에 로컬 스토리지에 저장될 내용입니다.
let toDos = [];

// 5. 배열에 담긴 할 일들을 로컬 스토리지에 저장하는 함수
function saveToDos() {
    // 배열을 그대로 넣으면 브라우저가 텍스트로 인식하지 못하므로, JSON.stringify를 사용해 단순한 텍스트(문자열) 형태로 변환해서 저장합니다.
    localStorage.setItem(TODOS_KEY, JSON.stringify(toDos));
}

// 4. X 버튼을 눌렀을 때 할 일을 삭제하는 함수
function deleteToDo(event) {
    const li = event.target.parentElement; // 클릭된 버튼의 부모(어떤 li인지)를 찾습니다.
    li.remove(); // 화면에서 해당 li를 삭제합니다.
    
    // 로컬 스토리지에 저장된 배열에서도 클릭된 요소의 id와 다른 것들만 남기고 필터링(삭제)합니다.
    toDos = toDos.filter((toDo) => toDo.id !== parseInt(li.id));
    saveToDos(); // 삭제가 반영된 새 배열을 다시 로컬 스토리지에 덮어씌웁니다.
}

// 3. 할 일을 화면에 그려주는 함수
function paintToDo(newTodo) {
    const li = document.createElement("li"); // li 태그 생성
    li.id = newTodo.id; // 삭제할 때 어떤 항목인지 식별하기 위해 고유한 id를 부여합니다.
    
    const span = document.createElement("span"); // 텍스트가 들어갈 span 태그 생성
    span.innerText = newTodo.text;
    
    const button = document.createElement("button"); // 삭제 버튼 생성
    button.innerText = "❌";
    button.addEventListener("click", deleteToDo); // 버튼 클릭 시 삭제 함수 실행
    
    li.appendChild(span); // li 안에 span 넣기
    li.appendChild(button); // li 안에 버튼 넣기
    toDoList.appendChild(li); // 완성된 li를 HTML의 ul 안에 밀어 넣기
}

// 2. 폼에서 엔터를 쳤을 때 실행되는 함수
function handleToDoSubmit(event) {
    event.preventDefault(); // 새로고침 방지
    const newTodo = toDoInput.value; // 입력창의 현재 값을 변수에 복사해 둡니다.
    toDoInput.value = ""; // 입력창을 다시 빈칸으로 비워줍니다.
    
    // 단순한 텍스트가 아니라, 나중에 삭제를 위해 고유한 id(현재 시간 밀리초)를 가진 객체 형태로 만듭니다.
    const newTodoObj = {
        text: newTodo,
        id: Date.now(),
    };
    
    toDos.push(newTodoObj); // 배열에 새로운 할 일 객체를 밀어 넣습니다.
    paintToDo(newTodoObj); // 화면에 방금 추가한 할 일을 그려줍니다.
    saveToDos(); // 로컬 스토리지에 변경된 배열을 저장합니다.
}

// 1. 폼에 이벤트 리스너 달기
toDoForm.addEventListener("submit", handleToDoSubmit);

// --- 앱이 처음 켜졌을 때 실행되는 부분 ---
const savedToDos = localStorage.getItem(TODOS_KEY);

if (savedToDos !== null) {
    // 단순 텍스트로 저장된 배열을 다시 자바스크립트가 이해할 수 있는 진짜 배열 구조로 되돌립니다(JSON.parse).
    const parsedToDos = JSON.parse(savedToDos);
    toDos = parsedToDos; // 기존에 저장된 할 일들을 toDos 배열에 복원합니다.
    parsedToDos.forEach(paintToDo); // 저장되어 있던 할 일들을 하나씩 화면에 다시 그려줍니다.
}