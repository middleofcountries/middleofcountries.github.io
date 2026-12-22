/**
 * Middle of Countries — Embed Widget
 * Usage: <script src="https://middleofcountries.github.io/widget.js"></script>
 *        <div class="moc-widget" data-country="Germany"></div>
 *
 * Options (data attributes):
 *   data-country="Germany"     — Country name (required)
 *   data-theme="dark"          — light (default) or dark
 *   data-show-map="true"       — show mini map (default: true)
 *   data-lang="en"             — language code
 */
(function() {
  'use strict';

  const BASE = 'https://middleofcountries.github.io';
  let cachedData = null;

  async function getData() {
    if (cachedData) return cachedData;
    const r = await fetch(BASE + '/data.json');
    cachedData = await r.json();
    return cachedData;
  }

  function formatNum(n) {
    if (!n) return '—';
    if (n >= 1e9) return (n / 1e9).toFixed(1) + 'B';
    if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M';
    if (n >= 1e3) return (n / 1e3).toFixed(0) + 'K';
    return String(n);
  }

  function latStr(lat) {
    return Math.abs(lat).toFixed(4) + '°' + (lat >= 0 ? 'N' : 'S');
  }
  function lonStr(lon) {
    return Math.abs(lon).toFixed(4) + '°' + (lon >= 0 ? 'E' : 'W');
  }

  async function renderWidget(el) {
    const countryName = el.getAttribute('data-country') || '';
    const theme       = el.getAttribute('data-theme') || 'light';
    const showMap     = el.getAttribute('data-show-map') !== 'false';

    if (!countryName) {
      el.innerHTML = '<p style="color:red;font-size:.8rem">data-country attribute is required</p>';
      return;
    }

    el.innerHTML = '<div style="padding:1rem;text-align:center;color:#888;font-size:.8rem">Loading...</div>';

    try {
      const data = await getData();
      const country = data.countries.find(c =>
        c.name.toLowerCase() === countryName.toLowerCase() ||
        c.slug === countryName.toLowerCase().replace(/\s+/g, '-')
      );

      if (!country) {
        el.innerHTML = `<p style="color:red;font-size:.8rem">Country "${countryName}" not found</p>`;
        return;
      }

      const isDark  = theme === 'dark';
      const bg      = isDark ? '#1e1e2e' : '#ffffff';
      const text    = isDark ? '#e2e8f0' : '#1a1a2e';
      const muted   = isDark ? '#6b7280' : '#888';
      const border  = isDark ? '#2d2d44' : '#e5e7eb';
      const accent  = '#667eea';
      const statBg  = isDark ? '#252535' : '#f0f4ff';
      const isoCode = country.slug.length === 2 ? country.slug :
        (country.name === 'Germany' ? 'de' :
         country.name === 'France' ? 'fr' :
         country.name === 'United States' ? 'us' : '');

      const flagUrl = isoCode ?
        `https://flagcdn.com/w80/${isoCode}.png` :
        `https://flagcdn.com/w80/un.png`;

      // ISO kod haritasi (genis)
      const ISO_MAP = {
        "Afghanistan":"af","Albania":"al","Algeria":"dz","Andorra":"ad","Angola":"ao",
        "Antigua and Barbuda":"ag","Argentina":"ar","Armenia":"am","Australia":"au",
        "Austria":"at","Azerbaijan":"az","Bahamas":"bs","Bahrain":"bh","Bangladesh":"bd",
        "Barbados":"bb","Belarus":"by","Belgium":"be","Belize":"bz","Benin":"bj",
        "Bhutan":"bt","Bolivia":"bo","Bosnia and Herzegovina":"ba","Botswana":"bw",
        "Brazil":"br","Brunei":"bn","Bulgaria":"bg","Burkina Faso":"bf","Burundi":"bi",
        "Cabo Verde":"cv","Cambodia":"kh","Cameroon":"cm","Canada":"ca",
        "Central African Republic":"cf","Chad":"td","Chile":"cl","China":"cn",
        "Colombia":"co","Comoros":"km","Congo (Congo-Brazzaville)":"cg","Costa Rica":"cr",
        "Croatia":"hr","Cuba":"cu","Cyprus":"cy","Czechia":"cz",
        "Democratic Republic of the Congo":"cd","Denmark":"dk","Djibouti":"dj",
        "Dominica":"dm","Dominican Republic":"do","Ecuador":"ec","Egypt":"eg",
        "El Salvador":"sv","Equatorial Guinea":"gq","Eritrea":"er","Estonia":"ee",
        "Eswatini":"sz","Ethiopia":"et","Fiji":"fj","Finland":"fi","France":"fr",
        "Gabon":"ga","Gambia":"gm","Georgia":"ge","Germany":"de","Ghana":"gh",
        "Greece":"gr","Grenada":"gd","Guatemala":"gt","Guinea":"gn",
        "Guinea-Bissau":"gw","Guyana":"gy","Haiti":"ht","Honduras":"hn","Hungary":"hu",
        "Iceland":"is","India":"in","Indonesia":"id","Iran":"ir","Iraq":"iq",
        "Ireland":"ie","Israel":"il","Italy":"it","Jamaica":"jm","Japan":"jp",
        "Jordan":"jo","Kazakhstan":"kz","Kenya":"ke","Kiribati":"ki","Kuwait":"kw",
        "Kyrgyzstan":"kg","Laos":"la","Latvia":"lv","Lebanon":"lb","Lesotho":"ls",
        "Liberia":"lr","Libya":"ly","Liechtenstein":"li","Lithuania":"lt",
        "Luxembourg":"lu","Madagascar":"mg","Malawi":"mw","Malaysia":"my",
        "Maldives":"mv","Mali":"ml","Malta":"mt","Marshall Islands":"mh",
        "Mauritania":"mr","Mauritius":"mu","Mexico":"mx","Micronesia":"fm",
        "Moldova":"md","Monaco":"mc","Mongolia":"mn","Montenegro":"me","Morocco":"ma",
        "Mozambique":"mz","Myanmar":"mm","Namibia":"na","Nauru":"nr","Nepal":"np",
        "Netherlands":"nl","New Zealand":"nz","Nicaragua":"ni","Niger":"ne",
        "Nigeria":"ng","North Korea":"kp","North Macedonia":"mk","Norway":"no",
        "Oman":"om","Pakistan":"pk","Palau":"pw","Panama":"pa",
        "Papua New Guinea":"pg","Paraguay":"py","Peru":"pe","Philippines":"ph",
        "Poland":"pl","Portugal":"pt","Qatar":"qa","Romania":"ro","Russia":"ru",
        "Rwanda":"rw","Saint Kitts and Nevis":"kn","Saint Lucia":"lc",
        "Saint Vincent and the Grenadines":"vc","Samoa":"ws","San Marino":"sm",
        "Sao Tome and Principe":"st","Saudi Arabia":"sa","Senegal":"sn",
        "Serbia":"rs","Seychelles":"sc","Sierra Leone":"sl","Singapore":"sg",
        "Slovakia":"sk","Slovenia":"si","Solomon Islands":"sb","Somalia":"so",
        "South Africa":"za","South Korea":"kr","South Sudan":"ss","Spain":"es",
        "Sri Lanka":"lk","Sudan":"sd","Suriname":"sr","Sweden":"se",
        "Switzerland":"ch","Syria":"sy","Taiwan":"tw","Tajikistan":"tj",
        "Tanzania":"tz","Thailand":"th","Timor-Leste":"tl","Togo":"tg",
        "Tonga":"to","Trinidad and Tobago":"tt","Tunisia":"tn","\u00dcrkiye":"tr",
        "Turkmenistan":"tm","Tuvalu":"tv","Uganda":"ug","Ukraine":"ua",
        "United Arab Emirates":"ae","United Kingdom":"gb","United States":"us",
        "Uruguay":"uy","Uzbekistan":"uz","Vanuatu":"vu","Vatican City":"va",
        "Venezuela":"ve","Vietnam":"vn","Yemen":"ye","Zambia":"zm","Zimbabwe":"zw"
      };
      const iso = ISO_MAP[country.name] || 'un';
      const flag = `https://flagcdn.com/w80/${iso}.png`;

      const mapIframe = showMap ? `
        <div style="margin:.75rem 0;border-radius:10px;overflow:hidden;border:1px solid ${border}">
          <iframe
            src="https://www.openstreetmap.org/export/embed.html?bbox=${country.longitude - 3},${country.latitude - 2},${country.longitude + 3},${country.latitude + 2}&layer=mapnik&marker=${country.latitude},${country.longitude}"
            style="width:100%;height:160px;border:none;display:block"
            loading="lazy"
            title="Map of ${country.name} center">
          </iframe>
        </div>` : '';

      el.innerHTML = `
        <div style="background:${bg};border:1px solid ${border};border-radius:14px;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;max-width:400px">
          <div style="background:linear-gradient(135deg,#667eea,#764ba2);padding:.85rem 1rem;display:flex;align-items:center;gap:.7rem">
            <img src="${flag}" alt="Flag of ${country.name}" style="width:40px;height:27px;border-radius:4px;object-fit:cover">
            <div>
              <div style="color:#fff;font-weight:700;font-size:.95rem">${country.name}</div>
              <div style="color:rgba(255,255,255,.8);font-size:.72rem">Geographic Center</div>
            </div>
          </div>
          <div style="padding:.85rem 1rem">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:.6rem;margin-bottom:.75rem">
              <div style="background:${statBg};border-radius:8px;padding:.6rem;text-align:center">
                <div style="font-size:.62rem;color:${muted};text-transform:uppercase;letter-spacing:.5px">Latitude</div>
                <div style="font-size:.95rem;font-weight:700;color:${accent};font-family:monospace;margin-top:2px">${latStr(country.latitude)}</div>
              </div>
              <div style="background:${statBg};border-radius:8px;padding:.6rem;text-align:center">
                <div style="font-size:.62rem;color:${muted};text-transform:uppercase;letter-spacing:.5px">Longitude</div>
                <div style="font-size:.95rem;font-weight:700;color:${accent};font-family:monospace;margin-top:2px">${lonStr(country.longitude)}</div>
              </div>
            </div>
            ${country.capital ? `
            <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:.5rem;margin-bottom:.75rem">
              <div style="background:${statBg};border-radius:8px;padding:.5rem;text-align:center">
                <div style="font-size:.6rem;color:${muted};text-transform:uppercase">Capital</div>
                <div style="font-size:.78rem;font-weight:600;color:${text};margin-top:2px">${country.capital}</div>
              </div>
              <div style="background:${statBg};border-radius:8px;padding:.5rem;text-align:center">
                <div style="font-size:.6rem;color:${muted};text-transform:uppercase">Population</div>
                <div style="font-size:.78rem;font-weight:600;color:${text};margin-top:2px">${formatNum(country.population)}</div>
              </div>
              <div style="background:${statBg};border-radius:8px;padding:.5rem;text-align:center">
                <div style="font-size:.6rem;color:${muted};text-transform:uppercase">Area</div>
                <div style="font-size:.78rem;font-weight:600;color:${text};margin-top:2px">${formatNum(country.area_km2)} km²</div>
              </div>
            </div>` : ''}
            ${mapIframe}
            <div style="display:flex;gap:.5rem">
              <a href="${country.maps.google}" target="_blank" style="flex:1;background:${accent};color:#fff;padding:.5rem;border-radius:7px;text-decoration:none;font-size:.75rem;font-weight:600;text-align:center">🗺 Google Maps</a>
              <a href="${country.detail_page}" target="_blank" style="flex:1;background:${statBg};color:${text};padding:.5rem;border-radius:7px;text-decoration:none;font-size:.75rem;font-weight:600;text-align:center;border:1px solid ${border}">View Details</a>
            </div>
          </div>
          <div style="border-top:1px solid ${border};padding:.5rem 1rem;text-align:center">
            <a href="${BASE}" target="_blank" style="color:${muted};font-size:.68rem;text-decoration:none">Powered by middleofcountries.github.io</a>
          </div>
        </div>`;
    } catch(e) {
      el.innerHTML = `<p style="color:red;font-size:.8rem">Error loading data: ${e.message}</p>`;
    }
  }

  function init() {
    document.querySelectorAll('.moc-widget').forEach(renderWidget);
    // Also observe dynamically added widgets
    const obs = new MutationObserver(mutations => {
      mutations.forEach(m => m.addedNodes.forEach(node => {
        if (node.nodeType === 1) {
          if (node.classList && node.classList.contains('moc-widget')) renderWidget(node);
          node.querySelectorAll && node.querySelectorAll('.moc-widget').forEach(renderWidget);
        }
      }));
    });
    obs.observe(document.body, {childList: true, subtree: true});
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Expose API for manual use
  window.MiddleOfCountries = {
    getData,
    renderWidget,
    version: '1.0.0'
  };
})();
