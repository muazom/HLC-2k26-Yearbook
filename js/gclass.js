const churchillStudents = [
  { name: "Adejumo Regina", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Adeniji Oluwaferanmi", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Adeogun Tolanikawo", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Andrew McAndrew", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Ayeni Joshua", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Boladale Davina", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Briggs Deborah", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Chuks Onyinyechi", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Ekpo Idongesit", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Ephraim Goodness", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Ezekiel Shallom", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Ilochi Amarachi", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Obahor Daniella", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Olubayo Testimony", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Omoike Peace", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Oshoma-Bello Aurora", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Owoseni Grace", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Raheem Titilayo", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Salu Oluwatofunmi", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Ugbaji Favor", role: "Class President", img: "../images/churchill/student1.jpg" },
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
