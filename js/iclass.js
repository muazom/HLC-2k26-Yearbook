const churchillStudents = [
  { name: "Adebayo Omolade", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Adeboyejo Oluwadamilola", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Adenuga Abdulbahri", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Afekhuai Bliss", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Agboola Precious", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Durotoye Bryan", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Elume Sonia", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Fashola Aaliyah", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Ike Stephanie", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Iriruaga THankGod", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Mfonobong Wisdom", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Mosaku Habibat", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Nwaiku Michelle", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Oke Flourish", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Olu-Williams Sophia", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Orekoya Emmanuel", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Orji Gift", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Oyetola Omotola", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Peter Princess", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Rahmon Fuad", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Sanni-Abu Safina", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Sobayo Oluwabunmi", role: "", img: "../images/churchill/"},
  { name: "Soyege Jonathan", role: "", img: ""},
  { name: "Utuetu Ejiro", role: "", img: ""}
];

const container = document.querySelector(".student-grid");

churchillStudents.forEach(student => {
  const card = document.createElement("div");
  card.classList.add("student-card");

  card.innerHTML = `
    <img src="${student.img}" alt="${student.name}">
    <div class="student-info">
      <h3>${student.name}</h3>
    </div>
  `;

  container.appendChild(card);
});
