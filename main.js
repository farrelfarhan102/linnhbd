
const message = `HAPPY BIRTHDAY YA SAYANG🤍🥳 .\nSemoga dengan bertambah nya usia rejeki kamu semakin lancar yaa, dan dimudahkan segala usahanya.\n\nsemangat terus buat menjalani kehidupan yang penuh cobaan ya, semoga kamu menjadi pribadi yang lebih baik lagi yaa sayang :3, .\n\nterimakasih yaa uda jadi perempuan yang kuat, dan semoga kita bisa selalu bersama ya  sayang.\nsemangat terus ya buat lipe nya sayang dimas bakal selalu support kamu di manapun dan kapanpun🤍\n\n\nDari Dimas`;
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

