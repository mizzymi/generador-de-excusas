function generateExcuse() {
  let who = ['The dog', 'My grandma', 'The mailman', 'My bird'];
  let action = ['ate', 'peed', 'crushed', 'broke'];
  let what = ['my homework', 'my phone', 'the car'];
  let when = [
    'before the class',
    'when I was sleeping',
    'while I was exercising',
    'during my lunch',
    'while I was praying'
  ];

  const randomFrom = array => array[Math.floor(Math.random() * array.length)];

  const excuse =
    randomFrom(who) + ' ' +
    randomFrom(action) + ' ' +
    randomFrom(what) + ' ' +
    randomFrom(when);

  return excuse;
}

window.onload = function () {
  const excuseElement = document.getElementById('excuse');
  excuseElement.innerHTML = generateExcuse();
};