// 내 정보는 이 파일만 고치면 페이지 전체에 반영됩니다.
export const profile = {
  name: "홍길동",
  role: "프론트엔드 개발자",
  intro: "읽기 쉽고 쓰기 편한 웹 화면을 만듭니다. 작은 불편을 발견하면 그냥 지나치지 않습니다.",
  location: "서울",
  email: "hello@example.com",
  about: [
    "사용자가 설명서 없이도 쓸 수 있는 화면을 좋아합니다. 그래서 만들기 전에 누가, 어떤 상황에서 쓰는지부터 묻습니다.",
    "일할 때는 작게 만들어 빨리 보여 주고, 받은 의견으로 다듬는 방식을 선호합니다.",
  ],
  skills: ["TypeScript", "React", "Next.js", "CSS", "웹 접근성", "Git"],
  projects: [
    { title: "동네 가게 예약 서비스", period: "2026", text: "전화 없이 세 번의 터치로 예약하는 화면을 설계하고 개발했습니다." },
    { title: "사내 디자인 시스템", period: "2025", text: "흩어져 있던 버튼과 입력창을 하나의 컴포넌트 모음으로 정리했습니다." },
    { title: "독서 기록 앱", period: "2024", text: "읽은 책과 문장을 모아 두는 개인 프로젝트입니다." },
  ],
  career: [
    { period: "2024 – 현재", place: "회사 이름", role: "프론트엔드 개발자" },
    { period: "2022 – 2024", place: "이전 회사 이름", role: "웹 퍼블리셔" },
    { period: "2018 – 2022", place: "학교 이름", role: "전공" },
  ],
  links: [
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ],
};

export const menu = [
  { label: "소개", href: "#about" },
  { label: "프로젝트", href: "#projects" },
  { label: "경력", href: "#career" },
  { label: "연락", href: "#contact" },
];
