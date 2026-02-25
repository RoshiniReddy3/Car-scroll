gsap.registerPlugin(ScrollTrigger)



let tl = gsap.timeline({

scrollTrigger:{

trigger:".hero",

start:"top top",

end:"+=2000",

scrub:1,

pin:true

}

})



// move car across road

tl.to("#car",{

x:window.innerWidth + 600,

ease:"none"

})



// show content after car passes

tl.to(".content",{

opacity:1,
duration:0.5

})