const buttons = document.querySelectorAll("a");
const box = document.querySelectorAll(".box");

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function (e) {
    e.preventDefault();
    for (let j = 0; j < buttons.length; j++) {
      buttons[j].classList.remove("active");
    }
    buttons[i].classList.add("active");
    
    let text = buttons[i].innerText;
    text = text.toLowerCase();
    
    for (let i = 0; i < box.length; i++) {
        box[i].classList.remove("active");
      }
  
      for (let i = 0; i < box.length; i++) {
        if (box[i].id === text) {
          box[i].classList.add("active");
        }
      }
  
  });
  
}