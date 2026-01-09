let players = ["Oyuncu1", "Oyuncu2"];
let isAdmin = false;

function renderPlayers() {
    const list = document.getElementById("player-list");
    list.innerHTML = "";
    players.forEach(player => {
        let li = document.createElement("li");
        li.textContent = player;
        list.appendChild(li);
    });
}

function addPlayer() {
    const name = prompt("Oyuncu adı gir:");
    if (name) {
        players.push(name);
        renderPlayers();
    }
}

function loginAsAdmin() {
    const pass = prompt("Yönetici şifresi: (örnek: 1234)");
    if (pass === "1234") {
        isAdmin = true;
        document.getElementById("admin-panel").style.display = "block";
        alert("Yönetici girişi başarılı!");
    } else {
        alert("Hatalı şifre!");
    }
}

renderPlayers();