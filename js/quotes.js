// 1. 명언과 작가 정보가 담긴 배열(리스트)을 만듭니다.
const quotes = [
    { quote: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" },
    { quote: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
    { quote: "The world is a book and those who do not travel read only one page.", author: "Saint Augustine" },
    { quote: "Life is either a daring adventure or nothing at all.", author: "Helen Keller" },
    { quote: "To Travel is to Live", author: "Hans Christian Andersen" }
];

// 2. HTML에서 명언과 작가가 들어갈 <span> 태그를 찾아옵니다.
const quote = document.querySelector("#quote span:first-child");
const author = document.querySelector("#quote span:last-child");

// 3. 0부터 (배열의 길이 - 1) 사이의 무작위 숫자를 하나 뽑습니다.
// Math.random()은 0~1 사이의 랜덤 소수점을, Math.floor()는 소수점을 버리고 정수로 만들어 줍니다.
const todaysQuote = quotes[Math.floor(Math.random() * quotes.length)];

// 4. 무작위로 뽑힌 명언과 작가를 화면에 텍스트로 넣어줍니다.
quote.innerText = todaysQuote.quote;
author.innerText = todaysQuote.author;