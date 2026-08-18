const starttime=28
let timeinsec=starttime*60
const countdownel=document.getElementById("countdown")
setInterval(updatecountdown,1000)
function updatecountdown(){
    const minutes=Math.floor(timeinsec/60)
    const seconds=timeinsec%60
    countdownel.innerHTML=`${minutes}:${seconds}`
    timeinsec--
    if(timeinsec<0){
        clearInterval(updatecountdown)
        countdownel.innerHTML="Time's up!"
    }
}