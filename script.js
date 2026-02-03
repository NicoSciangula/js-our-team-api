function generateCard(member) {
  const { name, role, email, img } = member;
  const newDiv = document.createElement("div");
  newDiv.classList.add("card");
  newDiv.innerHTML = `
                <img src="${img}" alt="picture of the team-member">
                <div class="card-description">
                    <h2>${name}</h2>
                    <h3>${role}</h3>
                    <p>${email}</p>
                </div>
            `;
  return newDiv;
}

const containerCard = document.querySelector(".container");

axios
  .get("https://boolean-teachers.github.io/mock/api/members/")
  .then((res) => {
    const teamMember = res.data;
    console.log(teamMember);
    for (let i = 0; i < teamMember.length; i++) {
      containerCard.append(generateCard(teamMember[i]));
    }
    generateCard(teamMember);
  })
  .catch((error) => {
    console.error("errore nel recupero dati", error);
  });

