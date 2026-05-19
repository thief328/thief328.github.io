// 1. 이미지 파일 이름들을 배열로 만듭니다. (img 폴더에 넣은 파일명과 똑같아야 합니다!)
const images = ["0.jpg", "1.jpg", "2.jpg"];

// 2. 명언 때와 완벽히 똑같은 방식으로 무작위 숫자를 뽑아 이미지를 하나 고릅니다.
const chosenImage = images[Math.floor(Math.random() * images.length)];

// 3. 자바스크립트에서 <img> 태그를 직접 생성합니다.
const bgImage = document.createElement("img");

// 4. 방금 만든 <img> 태그의 주소(src)를 우리가 고른 이미지 경로로 설정합니다.
bgImage.src = `img/${chosenImage}`;

// 5. CSS에서 예쁘게 디자인해둔 스타일을 적용하기 위해 'bgImage'라는 클래스를 달아줍니다.
bgImage.classList.add("bgImage");

// 6. 완성된 <img> 태그를 HTML의 <body> 안쪽 맨 끝에 밀어 넣습니다(추가합니다).
document.body.appendChild(bgImage);