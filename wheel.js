const wheelFrame = document.querySelector('.wheel-frame');
const wheel = document.querySelector('.wheel-rotator');
const wheelImage = document.querySelector('.wheel-image');

if (wheelFrame && wheel && wheelImage) {

  let angle = 0;
  let wheelAngle = 0;
  let step = 0;

  /* INDIVIDUAL WHEEL ROTATION */

  const wheelSteps = [
    30, // 1
    30, // 2
    30, // 3
    30, // 4
    30, // 5
    30, // 6
    30, // 7
    30, // 8
    30, // 9
    30, // 10
    30, // 11
    30  // 12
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

  tapLayer.addEventListener('click', () => {

    angle += 30;
    wheelAngle += wheelSteps[step];

    wheel.style.transform = `rotate(${angle}deg)`;

    wheelImage.style.transform =
      `rotate(${wheelAngle - angle}deg)`;

    step = (step + 1) % 12;

  });

  tapLayer.addEventListener('contextmenu', (event) => {
    event.preventDefault();
  });
  /* AUTOMATIC ROTATION */

  setInterval(() => {
    tapLayer.click();
  }, 3000);
}
