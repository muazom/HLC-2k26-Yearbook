const churchillStudents = [
  { name: "Adebiyi Oluwabukumi", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Abraham Jeremiah", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Abba Princess", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Adeniji Peter", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Aderibigbe Oluwafemi", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Adikwu Godwin", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Apeji Precious", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Balogun Tomiwa", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Edoho Francesca", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Fabayo Olasubomi", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Gbadegesin Adil", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Ibrahim Ikeoluwa", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Justin-Sonde Nmesoma", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Muili Muazom Olatunde", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Nwaezeigwe Godiva", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Nwanwene Joan", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Odiagbe Joy", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Onwuanibe Wisdom", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Sunday Samuel", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Wilkey Will", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Yusuf Grace", role: "Class President", img: "../images/churchill/student1.jpg" },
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
