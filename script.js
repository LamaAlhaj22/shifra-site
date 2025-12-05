// ========== عناصر الـ Navbar ==========
const navHome = document.getElementById("nav-home");
const navCourses = document.getElementById("nav-courses");
const navPortfolio = document.getElementById("nav-portfolio");
const navContact = document.getElementById("nav-contact");

// ========== أقسام الصفحة ==========
const homeSec = document.getElementById("home-section");
const coursesSec = document.getElementById("courses-section");
const portfolioSec = document.getElementById("portfolio-section");
const contactSec = document.getElementById("contact-section");

// دالة لإظهار قسم واحد وإخفاء الباقي
function showSection(section) {
  homeSec.style.display = "none";
  coursesSec.style.display = "none";
  portfolioSec.style.display = "none";
  contactSec.style.display = "none";

  section.style.display = "block";
  window.scrollTo(0, 0);
}

// ========== روابط الـ Navbar ==========
navHome.addEventListener("click", (e) => {
  e.preventDefault();
  showSection(homeSec);
});

navCourses.addEventListener("click", (e) => {
  e.preventDefault();
  showSection(coursesSec);
});

navPortfolio.addEventListener("click", (e) => {
  e.preventDefault();
  showSection(portfolioSec);
});

navContact.addEventListener("click", (e) => {
  e.preventDefault();
  showSection(contactSec);
});

// ========== كروت الدورات ==========
const courses = [
  {
    name: "دورة HTML & CSS",
    desc: "تعلم أساسيات تصميم المواقع.",
    duration: "4 أسابيع",
    price: "مجانية",
  },
  {
    name: "دورة JavaScript",
    desc: "تعلم أساسيات البرمجة.",
    duration: "5 أسابيع",
    price: "50$",
  },
  {
    name: "React Basics",
    desc: "مقدمة في React",
    duration: "4 أسابيع",
    price: "70$",
  },
];

const container = document.getElementById("coursesContainer");

courses.forEach((course) => {
  const card = document.createElement("div");
  card.className = "course-card";
  card.innerHTML = `
    <h3>${course.name}</h3>
    <p>${course.desc}</p>
    <p><strong>المدة:</strong> ${course.duration}</p>
    <p><strong>السعر:</strong> ${course.price}</p>
    <button class="bookBtn" data-course="${course.name}">احجز الآن</button>
  `;
  container.appendChild(card);
});
