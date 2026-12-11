// zegar.js - data i zegar w menu (jak w P1, wywołanie asynchroniczne setInterval)

function dwieCyfry(liczba) {
  if (liczba < 10) {
    return "0" + liczba;
  }
  return liczba;
}

function pokazCzas() {
  const teraz = new Date();
  document.getElementById("zegar").textContent =
    dwieCyfry(teraz.getHours()) + ":" + dwieCyfry(teraz.getMinutes()) + ":" + dwieCyfry(teraz.getSeconds());
}

function piszData() {
  const teraz = new Date();
  document.getElementById("data").textContent =
    dwieCyfry(teraz.getDate()) + "." + dwieCyfry(teraz.getMonth() + 1) + "." + teraz.getFullYear();
}

piszData();
pokazCzas();
setInterval(pokazCzas, 1000);
