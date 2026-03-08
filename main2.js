
const message = `awoo guyss ini biodata aku\ndibacaa yaaa!!\n\nNAMA : ANNISSA CAHYA APRILIA\nTANGGAL LAHIR : 19 APRIL 2007\nHOBI : LARII KALCERR & NONTON\nMAKAN KESUKAAN : KEBAB & BAKSO MALANG\nMINUMAN : SUSU MBOK DARMI & MILO\nWARNA FAV: UNGU\nFUN FACT: BANGUN MAATIIN ALARM MEREM LAGI,\nGAENAKANNYA GAENAK BGTT\n\nokeey cukupp!`;
function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}

