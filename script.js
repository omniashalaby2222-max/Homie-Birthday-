let current = 1;

function showScene(n){
  document.querySelectorAll(".scene").forEach(s => s.classList.remove("active"));
  document.getElementById("scene" + n)?.classList.add("active");
}

function nextScene(){
  current++;
  if(current === 6) startTyping();
  showScene(current);
}

/* typing effect */
function startTyping(){
  let text = "I hope this year brings you everything you've been quietly wishing for...";
  let i = 0;
  let el = document.getElementById("typingText");

  let interval = setInterval(() => {
    el.textContent += text[i];
    i++;
    if(i >= text.length) clearInterval(interval);
  }, 50);
}

/* cake */
function startCake(){
  document.getElementById("flame").style.display = "block";
}

function blowCandle(){
  document.getElementById("flame").style.display = "none";
  setTimeout(() => {
    current++;
    showScene(current);
  }, 1000);
}