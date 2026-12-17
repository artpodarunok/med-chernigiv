const pin = 'https://www.google.com/maps?cid=15759181743975820794&hl=uk';
const embeddedMap = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.754302055589!2d31.255914512699754!3d51.51772347169781!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46d547d53cc82787%3A0xdab3dc4ce87fedfa!2z0KfQtdGA0L3RltCz0ZbQsiDQnNC10LQgLSDQl9Cw0LrRg9C_0LrQsCDQvNC10LTRgw!5e0!3m2!1suk!2sua!4v1797525153977!5m2!1suk!2sua";
const directions = (mode) => 'https://www.google.com/maps/dir/?api=1&destination=%D0%A7%D0%B5%D1%80%D0%BD%D1%96%D0%B3%D1%96%D0%B2%20%D0%9C%D0%B5%D0%B4%20-%20%D0%97%D0%B0%D0%BA%D1%83%D0%BF%D0%BA%D0%B0%20%D0%BC%D0%B5%D0%B4%D1%83%2C%20%D0%B2%D1%83%D0%BB.%20%D0%86%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BC%D0%B5%D0%BD%D1%82%D0%B0%D0%BB%D1%8C%D0%BD%D0%B0%2C%206%2C%20%D0%A7%D0%B5%D1%80%D0%BD%D1%96%D0%B3%D1%96%D0%B2&travelmode=' + mode + (mode === 'driving' ? '&dir_action=navigate' : '');
const stylesheet = new URL('./med-route.css', import.meta.url).href;
if (!document.querySelector('link[data-med-route]')) {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = stylesheet;
  link.dataset.medRoute = '';
  document.head.append(link);
}
export function medRoute({ jsx: h, jsxs: hs }, React) {
  React.useEffect(() => {
    if (window.location.hash !== '#route') return;
    const frame = requestAnimationFrame(() => document.getElementById('route')?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, []);
  const external = { target: '_blank', rel: 'noopener noreferrer' };
  return h('section', { id: 'route', className: 'med-route', 'aria-labelledby': 'med-route-title',
    children: h('div', { className: 'container-page', children:
      hs('div', { className: 'med-route__card', children: [
        hs('div', { className: 'med-route__content', children: [
          h('span', { className: 'med-route__tag', children: 'Пункт приймання меду' }),
          h('h2', { id: 'med-route-title', children: 'Як доїхати' }),
          hs('address', { children: [h('strong', { children: 'вул. Інструментальна, 6' }), h('span', { children: 'Чернігів, 14000' })] }),
          h('p', { children: 'Оберіть спосіб поїздки. Google Карти запропонують маршрут від вашого місця або від адреси, яку ви введете.' }),
          hs('div', { className: 'med-route__actions', children: [
            h('a', { ...external, className: 'med-route__primary', href: directions('driving'), children: 'Прокласти маршрут авто' }),
            h('a', { ...external, className: 'med-route__secondary', href: directions('transit'), children: 'Громадським транспортом' }),
            h('a', { ...external, className: 'med-route__secondary', href: directions('walking'), children: 'Пішки' })
          ] }),
          hs('p', { className: 'med-route__tip', children: ['Перед поїздкою зателефонуйте, щоб узгодити час: ', h('a', { href: 'tel:+380959242745', children: '095 924 2745' }), '.'] })
        ] }),
        hs('div', { className: 'med-route__map', children: [
          h('iframe', { title: 'Google Карти: Чернігів Мед, вул. Інструментальна, 6', src: embeddedMap, loading: 'lazy', allowFullScreen: true, referrerPolicy: 'strict-origin-when-cross-origin' }),
          h('a', { ...external, className: 'med-route__map-link', href: pin, children: 'Відкрити точку в Google Картах' })
        ] })
      ] })
    })
  });
}
