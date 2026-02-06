document.querySelectorAll(".question-header").forEach(header => {
    header.addEventListener("click", () => {
      const answer = header.nextElementSibling;
      const icon = header.querySelector(".icon");

      answer.classList.toggle("show");

      icon.src = answer.classList.contains("show")
        ? "assets/images/icon-minus.svg"
        : "assets/images/icon-plus.svg";
    });
  });