// app.js - aplikacja SPA: wczytywanie podstron HTML techniką AJAX (Fetch API)

function zaladujStrone(nazwa) {
  fetch("strony/" + nazwa + ".html")
    .then(response => {
      if (!response.ok) {
        throw new Error("Nie udało się wczytać strony " + nazwa);
      }
      return response.text(); // odpowiedź jako tekst (kod HTML)
    })
    .then(html => {
      document.getElementById("tresc").innerHTML = html; // wstawienie podstrony do obszaru treści

      // podświetlenie aktywnej pozycji menu
      $(".nav-link").removeClass("active");
      $('.nav-link[data-strona="' + nazwa + '"]').addClass("active");

      // dane potrzebne na danej podstronie (js/dane.js)
      // ciekawostki z pliku TXT wczytuje przycisk na stronie głównej (na żądanie użytkownika)
      if (nazwa === "tuning") {
        wczytajTuning();
      }
      if (nazwa === "galeria") {
        wczytajGalerie();
      }
    })
    .catch(error => {
      document.getElementById("tresc").innerHTML = "<p>Błąd: " + error.message + "</p>";
    });
}

$(document).ready(function () {
  zaladujStrone("glowna"); // strona startowa

  // każdy link z atrybutem data-strona (menu i przyciski w treści) wczytuje podstronę
  $(document).on("click", "[data-strona]", function (zdarzenie) {
    zdarzenie.preventDefault(); // bez przechodzenia pod adres "#"
    zaladujStrone($(this).data("strona"));
  });
});
