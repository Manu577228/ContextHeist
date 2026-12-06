import { mountDemo } from '../components/demo.mjs';

const hero = document.getElementById('overview');

if (hero && !document.getElementById('demoMount')) {
  const container = document.createElement('div');

  container.id = 'demoMount';

  hero.insertAdjacentElement('afterend', container);

  mountDemo(container);
}
