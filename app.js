const usersContainer = document.querySelector("#usersContainer");
const api = "https://jsonplaceholder.typicode.com/users";

//functia fetch porneste cererea catre server (Promisiune)
fetch(api)
// .then() - inseamna "dup ace primesti raspunsul..."
    .then((res) => res.json()) //transformam raspunsul in obiect js, adica format JSON
    .then((data) => { // "data" este acum lista de 10 utilizatori
        data.forEach((user) => { // parcurgem fiecare utilizator din lista prin forEach
            //adaugam continut nou:
            usersContainer.innerHTML += ` 
            <div class="user-card">
                <h2><i class="fa-solid fa-circle-user"></i> ${user.name}</h2>
                <h3><i class="fa-solid fa-at"></i> @${user.username}</h3>
                
                <div class="info-group">
                    <div class="info-text">
                        <i class="fa-solid fa-envelope"></i> ${user.email}
                    </div>
                    <div class="info-text">
                        <i class="fa-solid fa-phone"></i> ${user.phone}
                    </div>
                    <div class="info-text">
                        <i class="fa-solid fa-location-dot"></i> 
                        <span>${user.address.street}, ${user.address.suite}<br>
                        ${user.address.city}, ${user.address.zipcode}</span>
                    </div>
                    <div class="info-text">
                        <i class="fa-solid fa-building"></i> ${user.company.name}
                    </div>
                </div>

                <a href="http://${user.website}" target="_blank">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i> Vizitează Website
                </a>
            </div>`
        })
})

//  Apelați datele din https://jsonplaceholder.typicode.com/users, și să 
// afișați toate datele despre fiecare utilizator, stilizat și cu iconițe. 
// Creați o aplicație de tip Weather, afișați vremea de afară 
// (valorile tutoror proprietăților), pe baza oricărei locații (locația se citește din input), 
// proiectul trebuie să fie stilizat și cu iconițe.
