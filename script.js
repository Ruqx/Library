// Typewriter effect
function typeWriter(text, elementId, delay, callback) {
  let i = 0;
  function typing() {
    if (i < text.length) {
      document.getElementById(elementId).innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, delay);
    } else if (callback) {
      setTimeout(callback, 1000); // pause after typing
    }
  }
  typing();
}

window.onload = () => {
  // Step 1: Wait 1s, then start typing
  setTimeout(() => {
    typeWriter("I only have fantasy fiction and romance", "typing", 70, () => {
      // Step 2: Fade out splash and show main page
      setTimeout(() => {
        document.getElementById('splash').style.opacity = '0';
        setTimeout(() => {
          document.getElementById('splash').style.display = 'none';
          document.getElementById('main').style.display = 'block';
        }, 1000);
      }, 1000);
    });
  }, 1000);
};

function openPage(url) {
  window.location.href = url;
}

function openPage(url, element) {
    element.classList.add("entering");

    element.addEventListener("animationend", () => {
      window.location.href = url;
    }, { once: true });
  }