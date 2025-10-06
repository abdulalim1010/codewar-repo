let count = 0;

const value = document.getElementById('value');
const decrease = document.getElementById('decrease');
const increase = document.getElementById('increase');
const reset = document.getElementById('reset');

function updateDisplay() {
  value.textContent = count;
  if(count > 0){
    value.style.color = "green";
  } else if(count < 0){
    value.style.color = "red";
  } else {
    value.style.color = "black";
  }
}

increase.addEventListener('click', () => {
  count++;
  updateDisplay();
});

decrease.addEventListener('click', () => {
  count--;
  updateDisplay();
});

reset.addEventListener('click', () => {
  count = 0;
  updateDisplay();
});
