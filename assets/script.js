var display = document.querySelector('.result')
var button = document.querySelector('.buttons')
var prev = document.getElementById('prev')
var prevs = document.getElementById('prevs')
function press(input){
      display.value+=input;
      // localStorage.setItem('arr', JSON.stringify(input))
      localStorage.setItem('arr', JSON.stringify(display.value))
}
function calculate(){
      display.value=eval(display.value)
      // localStorage.setItem('arr', JSON.stringify(input))
      localStorage.setItem('arrs', JSON.stringify(display.value))
}
function his(){
      var disp=JSON.parse(localStorage.getItem('arrs'))
      var dis1=JSON.parse(localStorage.getItem('arr'))
      prev.innerHTML = disp      
      prevs.innerHTML = dis1
}
function clearDisplay(){
      display.value=''
      prev.value =''
      prevs.value=''
      
}