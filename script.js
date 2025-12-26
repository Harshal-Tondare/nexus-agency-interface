let locoScroll; // Global

function locomotiveAnimation() {
    gsap.registerPlugin(ScrollTrigger);

    locoScroll = new LocomotiveScroll({
        el: document.querySelector("#main"),
        smooth: true,
        tablet: { smooth: true },
        smartphone: { smooth: true }
    });
    locoScroll.on("scroll", ScrollTrigger.update);

    ScrollTrigger.scrollerProxy("#main", {
        scrollTop(value) {
            return arguments.length
                ? locoScroll.scrollTo(value, 0, 0)
                : locoScroll.scroll.instance.scroll.y;
        },
        getBoundingClientRect() {
            return {
                top: 0,
                left: 0,
                width: window.innerWidth,
                height: window.innerHeight
            };
        }
    });

    ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
    ScrollTrigger.refresh();
}

// Function to scroll to sections
function scrollToSection(id) {
    const target = document.querySelector(id);
    if(target && locoScroll){
        locoScroll.scrollTo(target);
    }
}

function loadingAnimation() {
    var tl = gsap.timeline()
    tl.from("#page1", {
        opacity: 0,
        duration: 0.2,
        delay: 0.2
    })
    tl.from("#page1", {
        transform: "scaleX(0.7) scaleY(0.2) translateY(80%)",
        borderRadius: "150px",
        duration: 2,
        ease: "expo.out"
    })
    tl.from("nav", {
        opacity: 0,
        delay: -0.2
    })
    tl.from("#page1 h1, #page1 p, #page1 div", {
        opacity: 0,
        duration: 0.5,
        stagger: 0.2
    })
}

function navAnimation() {
    var nav = document.querySelector("nav")

    nav.addEventListener("mouseenter", function () {
        let tl = gsap.timeline()

        tl.to("#nav-bottom", {
            height: "25vh", // Slightly taller for content
            duration: 0.5
        })
        tl.to(".nav-part2 h5", {
            display: "block",
            duration: 0.1
        })
        tl.to(".nav-part2 h5 span", {
            y: 0,
            stagger: { amount: 0.5 }
        })
        // Fade in the content inside the black box
        tl.to("#nav-bottom-content", {
            opacity: 1,
            duration: 0.3
        })
    })

    nav.addEventListener("mouseleave", function () {
        let tl = gsap.timeline()
        tl.to("#nav-bottom-content", {
            opacity: 0,
            duration: 0.1
        })
        tl.to(".nav-part2 h5 span", {
            y: 25,
            stagger: { amount: 0.2 }
        })
        tl.to(".nav-part2 h5", {
            display: "none",
            duration: 0.1
        })
        tl.to("#nav-bottom", {
            height: 0,
            duration: 0.2
        })
    })
}

// Renamed function: removed the Page 3 logic, kept the hover logic for case studies
function caseStudyAnimations() {
    var sections = document.querySelectorAll(".sec-right")
    sections.forEach(function (elem) {
        elem.addEventListener("mouseenter", function () {
            // Checks if video exists before trying to play it (Safety check)
            if(elem.childNodes[3]) {
                elem.childNodes[3].style.opacity = 1
                elem.childNodes[3].play()
            }
        })
        elem.addEventListener("mouseleave", function () {
            if(elem.childNodes[3]) {
                elem.childNodes[3].style.opacity = 0
                elem.childNodes[3].load()
            }
        })
    })
}

function page6Animations() {
    gsap.from("#btm6-part2 h4", {
        x: 0,
        duration: 1,
        scrollTrigger: {
            trigger: "#btm6-part2",
            scroller: "#main",
            start: "top 80%",
            end: "top 10%",
            scrub: true
        }
    })
}

locomotiveAnimation()
navAnimation()
caseStudyAnimations() // Updated function call
page6Animations()
loadingAnimation()