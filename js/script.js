//one or more card
const cards = document.querySelectorAll('.card');

cards.forEach(card => {
  const light = document.createElement('div');
  light.classList.add('light');
  card.appendChild(light);

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = -(y - centerY) / 10;
    const rotateY = (x - centerX) / 10;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    light.style.background = `
      radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.25), transparent 80%)
    `;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateX(0deg) rotateY(0deg)';
    light.style.background = 'transparent';
  });
});
