const trigger = document.getElementById('trigger');
const target = document.getElementById('target');
const originalSrc = target.src; // remembers picA.jpg

// mouse over the <p> → show picB
trigger.addEventListener('mouseover', function () {
  target.src = 'picB.jpg';
});

// mouse off the <p> → back to the original picture
trigger.addEventListener('mouseout', function () {
  target.src = originalSrc;
});