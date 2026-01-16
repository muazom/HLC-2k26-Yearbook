const churchillStudents = [
  { name: "Adedipe Ifeoluwa", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Adeogun Muneerah", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Adeosun Teniola", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Agu Jezereel", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Asakula Inioluwa", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Lawal Pamilerin", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Micheal Promise", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Molokwu Alexander", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Nwanwene Jonathan", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Nwodo Micheal", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Odiri Daniel", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Ogbonnaya James", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Okechukwu Amazing", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Olorunshola Enoch", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Oloyede Adepoju", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Olude Joel", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Ozor Kelvin", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Paul Collins", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Sholesi Joseph", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Stephen Elisha", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Ukegbu Nzubechukwu", role: "Class President", img: "../images/churchill/student1.jpg" },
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
