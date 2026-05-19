const weather = document.querySelector("#weather span:first-child");
const city = document.querySelector("#weather span:last-child");

// 발급받은 API 키를 아래 따옴표 안에 붙여넣으세요!
const API_KEY = "fc1d693564d9540b8b78ddfbdc381035"; 

// 2. 위치 좌표를 성공적으로 가져왔을 때 실행되는 함수
function onGeoOk(position) {
    const lat = position.coords.latitude; // 위도
    const lon = position.coords.longitude; // 경도
    
    // OpenWeather API에 날씨 정보를 요청하는 URL (units=metric 은 섭씨온도로 받겠다는 뜻입니다)
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
    
    // fetch 함수를 통해 인터넷 너머에 있는 날씨 데이터를 자바스크립트로 불러옵니다.
    fetch(url)
        .then((response) => response.json())
        .then((data) => {
            // data.name이 바로 현재 접속한 도시의 이름입니다!
            city.innerText = `📍 ${data.name}`; 
            
            // 날씨 상태와 온도를 합쳐서 보여줍니다.
            weather.innerText = `${data.weather[0].main} / ${Math.round(data.main.temp)}℃`;
        });
}

// 3. 위치 좌표를 가져오는 데 실패했을 때 실행되는 함수
function onGeoError() {
    alert("위치를 찾을 수 없습니다. 날씨 정보를 제공하지 못합니다.");
}

// 1. 브라우저에게 현재 사용자의 위치 좌표를 물어보는 기본 내장 기능입니다.
// 성공하면 onGeoOk를, 실패하면 onGeoError를 실행합니다.
navigator.geolocation.getCurrentPosition(onGeoOk, onGeoError);