const churchillStudents = [
  { name: "Abhulimen Livingston", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Adesoye Stephanie", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Aghayerinmwinre JOy", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Augustine Joyce", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Gbenga-Olusegun Omoluabi", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Ibahaze Alisa-Zion", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Joshua Bella", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Kazeem Iyinoluwa", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Martins Jesutofunmi", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Mustapha Fareedah", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Nnah Favor", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Olajide-Dada Anjolaoluwa", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Agoro Fatiu", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Onyemaechi Lilian", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Osiegba Christabel", role: "Vice President", img: "../images/churchill/student2.jpg" },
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
