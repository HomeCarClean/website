const wheelFrame = document.querySelector('.wheel-frame');
const wheel = document.querySelector('.wheel-rotator');
const wheelImage = document.querySelector('.wheel-image');

if (wheelFrame && wheel && wheelImage) {

  let angle = 0;
  let wheelAngle = 0;
  let step = 0;
  let autoSpin;
let resumeTimer;

  /* INDIVIDUAL WHEEL ROTATION */

   const wheelSteps = [
    -30, // 1
    -30, // 2
    -30, // 3
    -30, // 4
    -30, // 5
    -30, // 6
    -30, // 7
    -30, // 8
    -30, // 9
    -30, // 10
    -30, // 11
    -30  // 12
  ];

  const tapLayer = document.createElement('div');

  tapLayer.className = 'wheel-tap-layer';

  Object.assign(tapLayer.style, {
    position: 'absolute',
    inset: '0',
    cursor: 'pointer',
    WebkitTapHighlightColor: 'transparent',
    WebkitTouchCallout: 'none',
    WebkitUserSelect: 'none',
    userSelect: 'none',
    touchAction: 'manipulation',
    background: 'transparent',
    zIndex: '2'
  });

  wheelImage.style.transition = 'transform 0.4s ease';
  wheelImage.style.transformOrigin = '50% 50%';

  wheelFrame.appendChild(tapLayer);

tapLayer.addEventListener('click', (event) => {

  /* MENU 1 TOUCH DETECTION */

  if (event.isTrusted) {
    clearInterval(autoSpin);
clearTimeout(resumeTimer);

resumeTimer = setTimeout(() => {
  tapLayer.click();

  autoSpin = setInterval(() => {
    tapLayer.click();
  }, 3000);

}, 5000);

    const menuFrame = wheel.querySelector(
      'iframe[src="menu2.html"]'
    );

    const menuText = menuFrame?.contentDocument
      ?.getElementById('menu1');

    if (menuText) {

      const matrix = new DOMMatrix(
        getComputedStyle(wheel).transform
      );

      const frame = wheelFrame.getBoundingClientRect();

      const point = new DOMPoint(
        event.clientX - frame.left - frame.width / 2,
        event.clientY - frame.top - frame.height / 2
      ).matrixTransform(matrix.inverse());

      const x = point.x + frame.width / 2;
      const y = point.y + frame.height / 2;

      const rect = menuText.getBoundingClientRect();

          const touchWidth = 160;
      const touchHeight = 110;

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const left = centerX - touchWidth * 0.35;
      const top = centerY - touchHeight / 2;

      const localX = (x - left) / touchWidth;
      const localY = (y - top) / touchHeight;

      /* TRIANGLE TOUCH DETECTION */

      if (
        localX >= 0 &&
        localX <= 1 &&
        Math.abs(localY - 0.5) <= (1 - localX) / 2
      ) {
clearInterval(autoSpin);
clearTimeout(resumeTimer);

document.body.classList.add('menu-selected');

setTimeout(() => {
  window.location.href = 'test.html';
}, 800);
        return;
      }

    }

  }

    angle -= 30;
    wheelAngle += wheelSteps[step];

    wheel.style.transform = `rotate(${angle}deg)`;

    wheelImage.style.transform =
      `rotate(${wheelAngle - angle}deg)`;

    step = (step + 1) % 12;

  });

  tapLayer.addEventListener('contextmenu', (event) => {
    event.preventDefault();
  });
  /* PERMANENT MENU BLUR */

const blurFrame = wheel.querySelector(
  'iframe[src="menu2.html"]'
);

function showMenuBlur() {

  const menuText = blurFrame?.contentDocument
    ?.getElementById('menu1');

  if (!menuText) return;

  const rect = menuText.getBoundingClientRect();

  const touchWidth = 160;
  const touchHeight = 110;

  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  let debugArea = wheel.querySelector(
    '.menu-touch-debug'
  );

  if (!debugArea) {
    debugArea = document.createElement('div');
    debugArea.className = 'menu-touch-debug';
    wheel.appendChild(debugArea);
  }

  Object.assign(debugArea.style, {
    position: 'absolute',
    left: `${centerX - touchWidth * 0.35}px`,
    top: `${centerY - touchHeight / 2}px`,
    width: `${touchWidth}px`,
    height: `${touchHeight}px`,
    background: 'transparent',
    backdropFilter: 'blur(8px)',
    webkitBackdropFilter: 'blur(8px)',
    clipPath: 'shape(from 0% 0%, line to 90% 40%, curve to 90% 60% with 110% 50%, line to 0% 100%, close)',
    pointerEvents: 'none',
    zIndex: '10'
  });

}

blurFrame?.addEventListener('load', showMenuBlur);

showMenuBlur();
  /* AUTOMATIC ROTATION */

  autoSpin = setInterval(() => {
  tapLayer.click();
}, 3000);
}
