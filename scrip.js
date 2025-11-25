// Theme Toggle
document.getElementById('theme-toggle').addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  const isLight = document.body.classList.contains('light-mode');
  document.getElementById('theme-toggle').textContent = isLight ? 'Light Mode' : 'Dark Mode';
});

// Language Switch
const texts = {
  uz: {
    greeting: "Salom, men <span>Mirzaolimov Muhammadqodir</span>",
    role: "Backend Dasturchi",
    intro: "Veb-saytlar yaratish. JavaScript va zamonaviy frameworklar bilan tajribam bor. Har bir loyihada sifatli va foydalanuvchilarga qulay yechimlar yaratishga intilaman.",
    aboutTitle: "Men haqimda",
    about1: "Dasturlash sohasida doimiy o'rganish va rivojlanish muhim deb hisoblayman. Yangi texnologiyalar va eng yaxshi amaliyotlar bilan tanishib turaman. Responsive dizayn, API integratsiyasi va zamonaviy veb standartlari bo'yicha bilimlarimni muntazam yangilab boraman.",
    about2: "Mijozlar bilan hamkorlik qilish va ularning g'oyalarini hayotga tatbiq etish menga katta quvonch bag'ishlaydi. Har bir loyihani o'ziga xos yondashuv bilan amalga oshiraman va eng yaxshi natijaga erishish uchun harakat qilaman. Agar sizda qiziq loyiha g'oyasi bo'lsa, men bilan bog'laning!",
    servicesTitle: "Xizmatlarim",
    portfolioTitle: "Mening loyihalarim",
    contactTitle: "Bog‘lanish"
  },
  en: {
    greeting: "Hello, I'm <span>Mirzaolimov Muhammadqodir</span>",
    role: "Backend Developer",
    intro: "I build websites with JavaScript and modern frameworks. I strive to create high-quality and user-friendly solutions in every project.",
    aboutTitle: "About Me",
    about1: "I believe continuous learning and growth are essential in programming. I stay updated with new technologies and best practices. I regularly improve my knowledge in responsive design, API integration, and modern web standards.",
    about2: "Collaborating with clients and bringing their ideas to life brings me great joy. I approach every project uniquely and work hard to achieve the best results. If you have an interesting project idea, feel free to contact me!",
    servicesTitle: "My Services",
    portfolioTitle: "My Projects",
    contactTitle: "Contact Me"
  }
};

document.getElementById('lang-select').addEventListener('change', (e) => {
  const lang = e.target.value;
  document.getElementById('greeting').innerHTML = texts[lang].greeting;
  document.getElementById('role').textContent = texts[lang].role;
  document.getElementById('intro').textContent = texts[lang].intro;
  document.getElementById('about-title').textContent = texts[lang].aboutTitle;
  document.getElementById('about-text-1').textContent = texts[lang].about1;
  document.getElementById('about-text-2').textContent = texts[lang].about2;
  document.getElementById('services-title').textContent = texts[lang].servicesTitle;
  document.getElementById('portfolio-title').textContent = texts[lang].portfolioTitle;
  document.getElementById('contact-title').textContent = texts[lang].contactTitle;
});

// Services Card Click Animation
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('expanded');
  });
});

// Contact Menu Button to Show Left Icons
const contactMenuBtn = document.getElementById('contact-menu-btn');
const leftContactIcons = document.querySelector('.left-contact-icons');
contactMenuBtn.addEventListener('click', (e) => {
  e.preventDefault();
  leftContactIcons.classList.toggle('visible');
  window.scrollTo({
    top: document.getElementById('contact').offsetTop,
    behavior: 'smooth'
  });
});