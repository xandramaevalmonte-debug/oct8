const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

const testimonials = [
  {
    name: "@x_r0ma.007",
    role: "Photography Enthusiast",
    content:
      "As someone passionate about photography, I instantly connected with their work. The composition feels like a perfectly framed shot, yet it carries a unique painterly touch. It’s art that speaks both visually and emotionally.",
    image: "7.jfif",
  },
  {
    name: "@senibunn_",
    role: "Portfolio Builder",
    content:
      "Working with Felixandra was an incredible experience. Their attention to detail and adaptability brought my character to life in a way that perfectly complemented my own work.",
    image: "8.jfif",
  },
  {
    name: "@_chinsaru",
    role: "Aspiring Artist",
    content:
      "Seeing their piece reminded me why I started drawing in the first place. There’s so much emotion and thought poured into every detail. It makes me want to reach that level someday.",
    image: "9.jfif",
  },
  {
    name: "@aliyartss",
    role: "Merchandise Designer",
    content:
      "I design for products every day, and their piece impressed me instantly. The clean composition and bold style make it perfect for adaptation. It has real market potential.",
    image: "10.jfif",
  },
  {
    name: "@star_5.28",
    role: "Experimenter",
    content:
      "As an experimenter, I admire their willingness to try bold choices. The artwork feels alive because it doesn’t stick to just one formula. It shows true innovation in practice.",
    image: "11.jfif",
  },
  {
    name: "@m0rg_20",
    role: "Style Explorer",
    content:
      "Every piece they create feels like a new direction to explore. The balance between consistency and experimentation is striking. It’s proof that style can evolve without losing identity.",
    image: "12.jfif",
  },
  {
    name: "@nyte.skyes",
    role: "Underground Artist",
    content:
      "Their art speaks to the outsiders, the ones who create for passion, not validation. It’s got edge, mood, and authenticity. That’s the essence of underground culture.",
    image: "13.jfif",
  },
  {
    name: "@kellideli_",
    role: "Minimalist Curator",
    content:
      "Their art has a quiet strength. It doesn’t shout, but it resonates deeply. That’s the beauty of minimalist expression.",
    image: "14.jfif",
  },
  {
    name: "@kafthedemon",
    role: "Private Individual",
    content:
      "Their art makes me feel at peace. It doesn’t need to be loud or dramatic to be powerful. It’s quietly unforgettable.",
    image: "15.jfif",
  },
  {
    name: "@dyxanii",
    role: "Character Developer",
    content:
      "The expressiveness in their art is remarkable. You can read a character’s mood, backstory, and intent in just a glance. That’s storytelling at its finest.",
    image: "16.jfif",
  },
  {
    name: "@_16_lili_lana",
    role: "Branding Client",
    content:
      "I wanted something that would connect with my audience while staying true to my brand. Their art achieved both effortlessly. It’s creative, strategic, and effective.",
    image: "17.jfif",
  },
  {
    name: "@meiva_art",
    role: "Peer Supporter",
    content:
      "As a peer, I’ve seen how much heart they put into their work. Every piece reflects their growth and dedication. It’s inspiring to stand beside them and cheer them on.",
    image: "18.jfif",
  },
];

const createTestimonialCard = (testimonial) => `
  <div class="card">
    <div class="profile">
      <img src="${testimonial.image}" alt="${testimonial.name}" />
      <div>
        <div class="name">${testimonial.name}</div>
        <div class="role">${testimonial.role}</div>
      </div>
    </div>
    <div class="content">${testimonial.content}</div>
  </div>
`;

const populateColumn = (columnId) => {
  const column = document.getElementById(columnId);
  [...testimonials, ...testimonials].forEach((t) => {
    column.innerHTML += createTestimonialCard(t);
  });
};

testimonials.sort(() => Math.random() - 0.5);
populateColumn("column1");
testimonials.sort(() => Math.random() - 0.5);
populateColumn("column2");
testimonials.sort(() => Math.random() - 0.5);
populateColumn("column3");