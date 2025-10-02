const images = [
  "https://picsum.photos/id/101/400/300",
  "https://picsum.photos/id/237/400/300",
  "https://picsum.photos/id/102/400/300"
];
let currentImg = 0;
let activeText = null;

function swipeImage() {
  currentImg = (currentImg + 1) % images.length;
  document.getElementById('main-img').src = images[currentImg];
  // Remove any text overlays on swipe:
  [...document.querySelectorAll('.editable-text')].forEach(el => el.remove());
}

function addText() {
  const imgContainer = document.getElementById('img-container');
  const textEl = document.createElement('div');
  textEl.className = 'editable-text';
  textEl.contentEditable = false;
  textEl.innerText = 'Double click to edit';
  textEl.style.color = '#000000ff';
  textEl.style.fontSize = '10px';
  textEl.style.fontFamily = 'Arial';
  textEl.style.backgroundColor  = '#20c990ff';
  textEl.onclick = function(e) {
    activeText = textEl;
      const rect = imgContainer.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2 + window.scrollX;
    const centerY = rect.top + rect.height / 2 + window.scrollY;
    showTextOptions(centerX, centerY);

    document.getElementById('text-input').value = textEl.innerText;
    document.getElementById('color-input').value = rgbToHex(textEl.style.color);
    document.getElementById('size-input').value = parseInt(textEl.style.fontSize);
    document.getElementById('font-input').value = textEl.style.fontFamily;
  };
  textEl.ondblclick = function() {
    textEl.contentEditable = true;
    textEl.focus();
  };
  textEl.onblur = function () {
    textEl.contentEditable = false;
  };
  // Make text draggable
  let offsetX = 0, offsetY = 0, dragging = false;
  textEl.onmousedown = function(e) {
    dragging = true;
    offsetX = e.offsetX;
    offsetY = e.offsetY;
    document.onmousemove = function(ev) {
      if (dragging) {
        let x = ev.pageX - imgContainer.offsetLeft - offsetX;
        let y = ev.pageY - imgContainer.offsetTop - offsetY;
        textEl.style.left = x + 'px';
        textEl.style.top = y + 'px';
      }
    }
    document.onmouseup = function() {
      dragging = false;
      document.onmousemove = null;
      document.onmouseup = null;
    }
  }
  imgContainer.appendChild(textEl);
}

function showTextOptions(x, y) {
  const options = document.getElementById('text-options');
  options.style.left = x + 'px';
  options.style.top = y + 'px';
  options.style.display = 'block';
}

function closeTextOptions() {
  document.getElementById('text-options').style.display = 'none';
  activeText = null;
}

function applyTextOptions() {
  if (!activeText) return;
  activeText.innerText = document.getElementById('text-input').value;
  activeText.style.color = document.getElementById('color-input').value;
  activeText.style.fontSize = document.getElementById('size-input').value + 'px';
  activeText.style.fontFamily = document.getElementById('font-input').value;
  closeTextOptions();
}

// Utility to get hex value from rgb
function rgbToHex(rgb) {
  const result = rgb.match(/d+/g);
  if (!result) return '#000000';
  return "#" + result.slice(0,3).map(x => ('0'+parseInt(x).toString(16)).slice(-2)).join('');
}