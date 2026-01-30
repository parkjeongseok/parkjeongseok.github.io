// DOM 요소 선택: HTML 문서에서 조작할 요소를 클래스 이름으로 찾아 변수에 저장합니다.
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const backdrop = document.querySelector(".menu-backdrop");

// 햄버거 메뉴 클릭 이벤트 리스너
hamburger.addEventListener("click", () => {
    // active 클래스를 토글(추가/제거)하여 메뉴를 보이거나 숨기고, 아이콘 모양을 변경합니다.
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
    backdrop.classList.toggle("active");

    // 메뉴가 열려있으면 스크롤 방지, 닫히면 해제
    if (navMenu.classList.contains("active")) {
        document.body.style.overflow = "hidden";
    } else {
        document.body.style.overflow = "";
    }
});

// 메뉴 링크 클릭 시 메뉴 닫기 (모바일 편의성)
// 모든 네비게이션 링크(.nav-link)를 선택하여 각각에 클릭 이벤트를 추가합니다.
document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", (e) => {
    // 1. 기본 동작(URL 해시 변경 및 히스토리 저장)을 막습니다.
    e.preventDefault();

    // 2. 클릭한 링크의 href 값(목표 섹션 ID)을 가져와 해당 요소로 부드럽게 스크롤합니다.
    const targetId = n.getAttribute("href");
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
        // 헤더 높이를 계산하여 그만큼 덜 스크롤하도록 위치 조정
        const headerHeight = document.querySelector(".header").offsetHeight;
        const elementPosition = targetSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerHeight;

        window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }

    // 3. 모바일 메뉴가 열려있다면 닫습니다.
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
    backdrop.classList.remove("active");
    document.body.style.overflow = "";
}));

// 배경(Backdrop) 클릭 시 메뉴 닫기
if (backdrop) {
    backdrop.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
        backdrop.classList.remove("active");
        document.body.style.overflow = "";
    });
}

// --- Hero 섹션 타이핑 효과 ---
const heroTitle = document.querySelector(".hero h1");
// 타이핑할 텍스트 내용 (HTML 태그 포함)
const typingText = "안녕하세요,<br>백엔드 개발자 <span>박정석</span>입니다.";
let typingIndex = 0;
let currentHtml = "";

// 초기화: 텍스트를 비우고 커서 추가
heroTitle.innerHTML = '<span class="cursor"></span>';

function typeWriter() {
    if (typingIndex < typingText.length) {
        let char = typingText[typingIndex];

        // HTML 태그 처리 (<br>, <span> 등)
        if (char === "<") {
            let tag = "";
            while (typingText[typingIndex] !== ">" && typingIndex < typingText.length) {
                tag += typingText[typingIndex];
                typingIndex++;
            }
            tag += ">"; // 닫는 괄호 추가
            currentHtml += tag;
        } else {
            currentHtml += char;
        }

        // 현재까지의 HTML + 커서 적용
        heroTitle.innerHTML = currentHtml + '<span class="cursor">&nbsp;</span>';
        typingIndex++;

        // 다음 글자 타이핑 (속도 조절: 100ms)
        setTimeout(typeWriter, 100);
    } else {
        // 타이핑이 끝난 후 3초 동안 깜빡이다가 커서 사라짐
        setTimeout(() => {
            const cursor = document.querySelector(".cursor");
            if (cursor) cursor.style.display = "none";
        }, 1000);
    }
}

// 페이지 로드 후 1초 뒤 타이핑 시작
setTimeout(typeWriter, 1000);


// --- 스크롤 시 Hero 섹션 흐려짐 효과 ---
const heroSection = document.querySelector(".hero");
// Top 버튼 요소 선택
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
    // 스크롤 비율 계산 (0 ~ 1)
    const scrollPosition = window.scrollY;
    const heroHeight = heroSection.offsetHeight;
    
    // 투명도 조절 (스크롤 내릴수록 투명해짐)
    // opacity가 0이 되면 안 보이므로 최소값 제한은 없음
    heroSection.style.opacity = 1 - (scrollPosition / heroHeight);
    
    // 블러 효과 (스크롤 내릴수록 흐려짐)
    heroSection.style.filter = `blur(${scrollPosition / 20}px)`;

    // Top 버튼 표시/숨김 (스크롤이 300px 이상 내려가면 표시)
    if (scrollPosition > 300) {
        scrollTopBtn.style.display = "block";
    } else {
        scrollTopBtn.style.display = "none";
    }
});

// Top 버튼 클릭 시 페이지 최상단으로 부드럽게 이동
scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// --- 토스트 메시지 함수 ---
let toastTimeout;
function showToast(message) {
    let toast = document.getElementById("toast");
    // 토스트 요소가 없으면 동적으로 생성
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast";
        document.body.appendChild(toast);
    }

    toast.innerHTML = '<i class="fas fa-check-circle"></i> ' + message;
    toast.classList.add("show");

    // 기존 타이머가 있다면 취소 (연속 클릭 시 바로 사라지지 않게)
    clearTimeout(toastTimeout);

    // 3초 후 메시지 숨김
    toastTimeout = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// --- 연락처 카드 기능 ---
// 이메일 카드 클릭 시 클립보드 복사
const emailCard = document.getElementById("email-card");
if (emailCard) {
    emailCard.addEventListener("click", () => {
        const emailText = emailCard.querySelector("p").innerText;
        navigator.clipboard.writeText(emailText).then(() => {
            showToast("이메일 주소가 복사되었습니다.");
        });
    });
}

// 전화번호 카드 클릭 시 전화 걸기
const phoneCard = document.getElementById("phone-card");
if (phoneCard) {
    phoneCard.addEventListener("click", () => {
        const phoneText = phoneCard.querySelector("p").innerText;
        window.location.href = "tel:" + phoneText;
    });
}