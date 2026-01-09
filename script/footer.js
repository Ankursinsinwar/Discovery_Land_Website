document.getElementById("footer").innerHTML = `  <footer class="footer-dark shutter-footer">

        <div class="footer-wrapper">

            <div class="footer-icon">
            <a href="./index.html"><img src="../assets/logo-mark.svg" alt=""></a>
                
            </div>

            <div class="footer-col footer-col1">
                <p class="footer-heading">GET IN TOUCH</p>
                <p class="my-1">(480) 624-5200</p>
                <a href="#">info@discoverylandco.com</a>
                <p class="footer-heading mt">REAL ESTATE</p>
                <a href="#">realestate@discoverylandco.com</a>
            </div>

            <div class="footer-col footer-col2">
                 <a class="/template/About_DLC.html" href="#">About</a>
                <a class="/template/our_world.html" href="./our_world.html">Our Worlds</a>
                <a class="/template/Real_Estate.html" href="#">Real Estate</a>
                <a class="/template/experience.html" href="./experience.html">Experiences</a>
                <a class="/template/gallery.html" href="./gallery.html">Gallery</a>
            </div>

            <div class="footer-col footer-col3">
                <a href="#">Foundation</a>
                <a href="#">Careers</a>
                <a href="#">Company</a>
                <a href="#">Contact</a>
                <a href="#">Privacy</a>
            </div>

        </div>

        <div class="footer-bottom">
            <p>© Discovery Land Company. All rights reserved.</p>
            <p>Site by Outpost</p>
        </div>

    </footer>`;

// const wp = window.location.pathname;
// console.log(wp);
// console.log(document.getElementById(wp));
document.querySelectorAll('.' + CSS.escape(window.location.pathname)).forEach(i => {
    i.style.borderBottom = '2px solid currentColor';
});