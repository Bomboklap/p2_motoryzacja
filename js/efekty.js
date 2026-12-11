// efekty.js - interakcja jQuery
// Podstrony są wczytywane później (AJAX), dlatego zdarzenia przypinamy do "document"
// i wskazujemy element drugim argumentem - zadziała też dla treści wstawionej po załadowaniu strony.

$(document).ready(function () {

  // ---------- animacja "lupa": powiększenie tekstu po najechaniu myszą ----------
  $(document).on("mouseenter", ".lupa", function () {
    $(this).stop().animate({ fontSize: "20px" }, 300);
  });
  $(document).on("mouseleave", ".lupa", function () {
    $(this).stop().animate({ fontSize: "16px" }, 300);
  });

  // ---------- animacja zdjęć w galerii: lekkie przygaszenie po najechaniu ----------
  $(document).on("mouseenter", ".zdjecie", function () {
    $(this).stop().animate({ opacity: 0.8 }, 200);
  });
  $(document).on("mouseleave", ".zdjecie", function () {
    $(this).stop().animate({ opacity: 1 }, 200);
  });

  // ---------- efekt "rozwijanie / zwijanie" (slideToggle) ----------
  $(document).on("click", "#przycisk", function () {
    $("#lista-stylow").slideToggle(500);
    if ($(this).text() === "Pokaż style >>>") {
      $(this).text("Ukryj style <<<");
    } else {
      $(this).text("Pokaż style >>>");
    }
  });

  // ---------- zmiana zdjęcia przód / tył (jak w P1) ----------
  $(document).on("click", "#przycisk-auto", function () {
    const obraz = $("#auto");
    if (obraz.attr("src") === "img/przod.jpg") {
      obraz.attr("src", "img/tyl.jpg").attr("alt", "Mercedes-Benz SEC (C126) - widok z tyłu");
      $(this).text("Pokaż z przodu");
    } else {
      obraz.attr("src", "img/przod.jpg").attr("alt", "Mercedes-Benz SEC (C126) - widok z przodu");
      $(this).text("Pokaż z tyłu");
    }
  });

  // ---------- walidacja dat w formularzu (jak w P1) ----------
  $(document).on("submit", "#formularz", function (zdarzenie) {
    const od = new Date($("#data-od").val());
    const doDaty = new Date($("#data-do").val());

    if (doDaty <= od) {
      zdarzenie.preventDefault();
      $("#komunikat").text("Data końcowa musi być późniejsza niż data początkowa.");
    } else {
      $("#komunikat").text("");
    }
  });
});
