const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {

        if(entry.isIntersecting){

            const counter = entry.target;
            const target = +counter.dataset.target;

            let count = 0;

            const update = () => {

                const increment = target / 100;

                if(count < target){

                    count += increment;
                    counter.innerText = Math.ceil(count);

                    setTimeout(update,20);

                }else{

                    counter.innerText = target;

                }

            }

            update();

            observer.unobserve(counter);

        }

    });
});

counters.forEach(counter=>{
    observer.observe(counter);
});
// Mobile Menu

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}
// Scroll Reveal

const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", reveal);

function reveal(){

    reveals.forEach(item=>{

        const windowHeight = window.innerHeight;
        const revealTop = item.getBoundingClientRect().top;
        const revealPoint = 100;

        if(revealTop < windowHeight - revealPoint){
            item.classList.add("active");
        }

    });

}