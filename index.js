let height = document.getElementById("heights");
let weight = document.getElementById("weights");
let calculate = document.getElementById("calculate");
let reload = document.getElementById("reload");
let bmiShow = document.getElementById("bmi");
let category = document.getElementById("category");

calculate.addEventListener("click", function() {
   let meter = height.value * 0.3048;
   let squaremeter = meter*meter;
   let bmiCal = (weight.value/squaremeter).toFixed(2);
   bmiShow.innerHTML = "Your BMI is : "+ bmiCal;

   if(bmiCal<18){
    category.innerHTML = "You are Under Weight";
   }else if(bmiCal>=18 && bmiCal<24){
    category.innerHTML = "You are Normal Weight";
   }else if(bmiCal>=24 && bmiCal<30){
    category.innerHTML = "You are Above Weight";
   }else if(bmiCal>=30){
    category.innerHTML = "You are Obes";
   }
})

reload.addEventListener("click", function(){
    window.location.reload();
})