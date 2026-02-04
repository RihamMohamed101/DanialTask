function showNav() {
  document.querySelector(".nav-link-container").classList.toggle("show");
}

document.querySelectorAll("#portofolio ul li a").forEach((e) => {
  e.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelectorAll("#portofolio ul li a").forEach((x) => {
      x.classList.remove("active");
    });
    e.target.classList.add("active");
    if (e.target.innerText == "All") {
      document.querySelectorAll(".portoflio-row .box").forEach((b) => {
        b.classList.remove("hidd");
      });
    } else if (e.target.innerText == "About") {
      document.querySelectorAll(".portoflio-row .box").forEach((b) => {
        if (b.id == "about") {
          b.classList.remove("hidd");
        } else {
          b.classList.add("hidd");
        }
      });
    } else if (e.target.innerText == "Design") {
      document.querySelectorAll(".portoflio-row .box").forEach((b) => {
        if (b.id == "design") {
          b.classList.remove("hidd");
        } else {
          b.classList.add("hidd");
        }
      });
    } else if (e.target.innerText == "Graphic") {
      document.querySelectorAll(".portoflio-row .box").forEach((b) => {
        if (b.id == "graphic") {
          b.classList.remove("hidd");
        } else {
          b.classList.add("hidd");
        }
      });
    }
  });
});

document.querySelectorAll(".dots span").forEach((e, i) => {
  e.addEventListener("click", (e) => {
    document
      .querySelectorAll(".dots span")
      .forEach((x) => x.classList.remove("dot-active"));
    e.target.classList.add("dot-active");
    let moveValue = i * -100;
    document.querySelector("#testemonial .test-content").style.transform =
      `translateX(${moveValue}%)`;
  });
});
