let homescore = 0
let guestscore = 0
let homeEl=document.getElementById("home-el")
let guestEl=document.getElementById("guest-el")

function add1(){
    homescore+=1
    homeEl.textContent=homescore
 }
function add2(){
 homescore+=2
 homeEl.textContent=homescore
  }
function add3(){
 homescore+=3
 homeEl.textContent=homescore
  }
  
  function addd1(){
    guestscore+=1
    guestEl.textContent=guestscore
  }
  function addd2(){
        guestscore+=2
            guestEl.textContent=guestscore
              }
  function addd3(){
        guestscore+=3
            guestEl.textContent=guestscore
              }
  function setzero(){
    homeEl.textContent=0
    guestEl.textContent=0
    homescore=0
    guestscore=0
  }
