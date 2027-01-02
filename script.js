// AlmaBetter portfolio starter template: small helper script.
// It only puts the current year in the footer. The site works without it.


(function () {
  var year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }
})();
