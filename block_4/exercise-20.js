// agendamento de horarios
for (let time = 8; time <= 12; time+=0.15) {
let minuts = time - Math.floor(time)


    if (minuts >= 0.6){
        time += 0.4
    }
   
    if (time >= 10) {
        console.log(time.toFixed(2))
    }
   
    else console.log(`0${time.toFixed(2)}`)      
}