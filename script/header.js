document.querySelector(".header").innerHTML = `
            <div class="navbar d-flex flex-row">
                <div class="logo d-flex flex-row">
                    <a href="./index.html"><img class="logo-img" src="../assets/logo-light.svg" width="55%"></a>
                </div>
                <div class="nav d-flex flex-row justify-content-center align-items-center">
                    <div class="links">
                        <p class="mx-2 px-2  my-0">
                        <a class="/template/About_DLC.html" href="#">About DLC</a>
                        </p>
                        <p class="mx-2 px-2  my-0">
                            <a class="/template/our_world.html" href="./our_world.html">Our Worlds</a>
                        </p>
                        <p class="mx-2 px-2  my-0">
                            <a class="/template/Real_Estate.html" href="#">Real Estate</a>
                        </p>
                        <p class="mx-2 px-2  my-0">
                            <a class="/template/experience.html" href="./experience.html">Experiences</a>
                        </p>
                        <p class="mx-2 px-2  my-0">
                            <a class="/template/Company.html" href="#">Company</a>
                        </p>
                        <p class="mx-2 px-2  my-0">
                            <a class="/template/gallery.html"  href="./gallery.html">Gallery</a>
                        </p>
                    </div>
                    <div class="hb d-flex flex-column mx-5 px-2 my-0 justify-content-center">
                        <div class="hbi"></div>
                        <div class="hbi"></div>
                    </div>
                </div>
            </div>
    `;

//     window.addEventListener('scroll', () => {
//     const header = document.querySelector('.header');
//     const logo_img = document.querySelector(".logo-img");
//         const hb = document.querySelector(".hb");
//         const hbi = document.querySelectorAll(".hbi");
//     const links = document.querySelectorAll(".nav p a");
//     if (window.scrollY) {
//         header.classList.add('active');
//         logo_img.src = "../assets/logo-dark.svg"
//         links.forEach(link => {
//         link.style.color = "black"
//         });
//         hb.style.borderColor = "black";
//         hbi.forEach(h => {
//         h.style.backgroundColor = "black"
//         });

//     } else {
//         header.classList.remove('active');
//         logo_img.src = "../assets/logo-light.svg";
//         links.forEach(link => {
//         link.style.color = "white"
//         });
//         hb.style.borderColor = "white"
//         hbi.forEach(h => {
//         h.style.backgroundColor = "white"
//         });
//     }
// });


let lastScrollY = window.scrollY;

window.addEventListener("scroll", () => {
    const header = document.querySelector(".header");
    const logo_img = document.querySelector(".logo-img");
    const hb = document.querySelector(".hb");
    const hbi = document.querySelectorAll(".hbi");
    const links = document.querySelectorAll(".nav p a");

    const currentScrollY = window.scrollY;

    /* SHOW / HIDE HEADER */
    if (currentScrollY > lastScrollY && currentScrollY > 80) {
        // scrolling DOWN → show
        header.style.top = "-150px";
    } else {
        // scrolling UP → hide
        header.style.top = "0";
    }

    /* COLOR SWITCH LOGIC (your existing logic, improved) */
    if (currentScrollY > 50) {
        header.classList.add("active");
        logo_img.src = "../assets/logo-dark.svg";
        links.forEach(link => link.style.color = "black");
        hb.style.borderColor = "black";
        hbi.forEach(h => h.style.backgroundColor = "black");
    } else {
        header.classList.remove("active");
        logo_img.src = "../assets/logo-light.svg";
        links.forEach(link => link.style.color = "white");
        hb.style.borderColor = "white";
        hbi.forEach(h => h.style.backgroundColor = "white");
    }

    lastScrollY = currentScrollY;
});

document.addEventListener("mousemove", (e) => {
    if (e.clientY) {
        document.querySelector(".header").style.top = "0";
    }
});

document.querySelectorAll('.' + CSS.escape(window.location.pathname)).forEach(i => {
    i.style.borderButtom = '1px currentColor solid';
});