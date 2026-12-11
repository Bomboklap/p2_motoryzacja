// dane.js - wczytywanie danych z plików TXT i JSON trzema technikami AJAX

// ---------- 1. Plik TXT - obiekt XMLHttpRequest (po kliknięciu przycisku) ----------
let ciekawostki = [];
let numer = 0;

function wczytajCiekawostki() {
  const xhr = new XMLHttpRequest();
  xhr.onload = function () {
    ciekawostki = this.responseText.trim().split("\n"); // każda linia pliku to jedna ciekawostka
    numer = 0;
    document.getElementById("ciekawostka").textContent = ciekawostki[0];
  };
  xhr.open("GET", "dane/ciekawostki.txt", true);
  xhr.send();
}

// wywoływana z atrybutu onclick przycisku (jak w P1)
function nastepnaCiekawostka() {
  if (ciekawostki.length === 0) {
    wczytajCiekawostki(); // jeśli jeszcze nie wczytano pliku - wczytaj go
    return;
  }
  numer = numer + 1;
  if (numer >= ciekawostki.length) {
    numer = 0;
  }
  document.getElementById("ciekawostka").textContent = ciekawostki[numer];
}

// ---------- 2. Plik JSON - funkcja fetch() ----------
function wczytajGalerie() {
  fetch("dane/galeria.json")
    .then(response => response.json()) // odpowiedź zamieniona na tablicę obiektów
    .then(zdjecia => {
      let html = "";
      zdjecia.forEach(zdjecie => {
        html += '<div class="col-sm-6 col-lg-3">' +
                  '<figure class="card h-100">' +
                    '<img src="' + zdjecie.plik + '" class="card-img-top zdjecie" alt="' + zdjecie.opis + '">' +
                    '<figcaption class="card-body">' + zdjecie.opis + '</figcaption>' +
                  '</figure>' +
                '</div>';
      });
      document.getElementById("galeria").innerHTML = html;
    })
    .catch(error => {
      document.getElementById("galeria").innerHTML = "<p>Błąd: " + error.message + "</p>";
    });
}

// ---------- 3. Plik JSON - metoda jQuery Ajax ----------
function wczytajTuning() {
  $.ajax({
    url: "dane/tuning.json",
    dataType: "json",
    success: function (dane) {
      let wiersze = "";
      $.each(dane, function (i, rekord) {
        wiersze += "<tr><td>" + rekord.rodzaj + "</td><td>" + rekord.przyklady + "</td><td>" + rekord.wplyw + "</td></tr>";
      });
      $("#tabela-tuning").html(wiersze);
    },
    error: function () {
      $("#tabela-tuning").html('<tr><td colspan="3">Nie udało się wczytać danych.</td></tr>');
    }
  });
}
