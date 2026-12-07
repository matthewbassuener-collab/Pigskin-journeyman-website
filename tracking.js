// Pigskin Journeyman booking intent tracking for GA4.
// Fires booking_open when a BOOK YOUR STAY toggle is opened, and
// property_page_click when a visitor clicks through to a house page.
(function () {
  var HOUSES = {
    '76eb4d655e8940068b4ea8b6d7af5e23': 'Lombardi House',
    'c930e6db4df648adbc2e7f15fd0358c0': 'Rockne House',
    '4853e3e2c1a8456a9f5ff0805b5b1832': 'Rockne 2.0',
    'dc33ec4e1cd841e5884161b7c7c3872f': 'Rockne Compound',
    '0beda0b097ff47ada0702fe0e6244ec9': 'Hall of Fame Snubs House',
    '789891241a1644da8b37f0672849a31a': 'GOAT House'
  };
  var PATHS = {
    '/lombardi/': 'Lombardi House',
    '/rockne/': 'Rockne House',
    '/rockne-2/': 'Rockne 2.0',
    '/rockne-compound/': 'Rockne Compound',
    '/snubs/': 'Hall of Fame Snubs House',
    '/goat-house/': 'GOAT House'
  };
  function send(name, params) {
    if (typeof window.gtag === 'function') window.gtag('event', name, params);
  }
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var toggle = e.target.closest('.booking-toggle');
    if (toggle) {
      // The inline onclick toggles .open before this bubbling listener runs,
      // so the class reflects the new state: only count opens, not closes.
      if (toggle.classList.contains('open')) {
        var wrap = toggle.closest('.booking-entry');
        var widget = wrap ? wrap.querySelector('.ownerrez-widget[data-propertyid]') : null;
        var id = widget ? widget.getAttribute('data-propertyid') : '';
        send('booking_open', {
          property: HOUSES[id] || 'Unknown',
          page_path: window.location.pathname
        });
      }
      return;
    }
    var link = e.target.closest('a[href]');
    if (link) {
      var path;
      try { path = new URL(link.href, window.location.href).pathname; } catch (err) { return; }
      if (PATHS[path] && path !== window.location.pathname) {
        send('property_page_click', {
          property: PATHS[path],
          page_path: window.location.pathname
        });
      }
    }
  });
}());
