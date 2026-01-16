const churchillStudents = [
  { name: "Adesanmi Oluwanifemi", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Adetowubo Ayomide", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Adegbaju Favor", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Boladale Fathia", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Biobaku Abiola", img: "" },
  { name: "Jarikre Edhereveno", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Nwankwo Emmanuella", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Nzekwue Chiamaka", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Ojifini Jewel", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Oke Korede Samuel", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Olajitan Jesufemi", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Olaleye Faith", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Olugbemi Sharon", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Oriade Temidayo", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Orire Ireayomide", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Osagiede Omoregie", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Osifodurin Stephanie", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Sahid Halimat", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Sani Abu Jumai", role: "Vice President", img: "../images/churchill/student2.jpg" },
  { name: "Shaola Olashubomi", role: "Treasurer", img: "../images/churchill/student3.jpg" },
  { name: "Silas Duru Henry", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Uzebu Daneilla", role: "Class President", img: "../images/churchill/student1.jpg" },
  { name: "Kolawole Daniel", role: "Class President", img: "../images/churchill/student1.jpg" },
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
