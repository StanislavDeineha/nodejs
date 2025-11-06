const url = require('url');
const qs = require('querystring');

module.exports = function makeHandler({ guests, templates, stats }) {
  return async function handler(req, res) {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    const method = req.method;

    stats.recordVisit(req);

    res.setHeader('Content-Type', 'text/html; charset=utf-8');

    try {
      if (pathname === '/' && method === 'GET') {
        res.writeHead(200);
        res.end(templates.renderHTML('Strona Główna', `<h1>Witaj na stronie!</h1><p>Odwiedziłeś ją już ${stats.getVisitCount()} razy.</p>`));

      } else if (pathname === '/stats' && method === 'GET') {
        const ipList = stats.getIpListHtml();
        res.writeHead(200);
        res.end(templates.renderHTML('Statystyki', `<h1>Statystyki odwiedzin</h1><ul>${ipList}</ul>`));

      } else if (pathname === '/form' && method === 'GET') {
        res.writeHead(200);
        res.end(templates.renderHTML('Formularz', `
          <h1>Dodaj Gościa</h1>
          <form action="/add" method="POST">
            <input type="text" name="name" placeholder="Wpisz imię" required>
            <input type="submit" value="Dodaj">
          </form>
        `));

      } else if (pathname === '/add' && method === 'POST') {
        let body = '';
        req.on('data', chunk => { body += chunk; });
        req.on('end', async () => {
          const postData = qs.parse(body);
          const name = postData.name;
          if (!name) {
            res.writeHead(400);
            res.end(templates.renderHTML('Błąd', `<h1>Błąd</h1><p>Pole "name" jest wymagane!</p>`));
            return;
          }
          const guest = await guests.addGuest(name);
          res.writeHead(200);
          res.end(templates.renderHTML('Sukces', `<h1>Sukces</h1><p>Dodano gościa: ${guest.name} (${guest.date})</p>`));
        });

      } else if (pathname === '/add' && method === 'GET') {
        const name = parsedUrl.query.name;
        if (!name) {
          res.writeHead(400);
          res.end(templates.renderHTML('Błąd', `<h1>Błąd</h1><p>Parametr "name" jest wymagany!</p>`));
          return;
        }
        const guest = await guests.addGuest(name);
        res.writeHead(200);
        res.end(templates.renderHTML('Sukces', `<h1>Sukces</h1><p>Dodano gościa: ${guest.name} (${guest.date})</p>`));

      } else if (pathname === '/list' && method === 'GET') {
        const list = await guests.readGuests();
        let listItems = '';
        list.forEach(g => { listItems += `<li>${g.name} - Dodano: ${g.date}</li>`; });
        const bodyHtml = listItems ? `<h1>Lista gości</h1><ul>${listItems}</ul>` : '<h1>Lista gości</h1><p>Lista gości jest pusta</p>';
        res.writeHead(200);
        res.end(templates.renderHTML('Lista Gości', bodyHtml));

      } else if (pathname === '/remove' && method === 'GET') {
        const name = parsedUrl.query.name;
        if (!name) {
          res.writeHead(400);
          res.end(templates.renderHTML('Błąd', `<h1>Błąd</h1><p>Parametr "name" jest wymagany!</p>`));
          return;
        }
        const removed = await guests.removeGuest(name);
        if (!removed) {
          res.writeHead(404);
          res.end(templates.renderHTML('Błąd', `<h1>Błąd</h1><p>Gość o imieniu "${name}" nie istnieje</p>`));
          return;
        }
        res.writeHead(200);
        res.end(templates.renderHTML('Sukces', `<h1>Sukces</h1><p>Usunięto gościa: ${name}</p>`));

      } else if (pathname === '/clear' && method === 'GET') {
        await guests.clearGuests();
        res.writeHead(200);
        res.end(templates.renderHTML('Sukces', `<h1>Sukces</h1><p>Zawartość pliku guests.json została usunięta</p>`));

      } else {
        res.writeHead(404);
        res.end(templates.renderHTML('404', `<h1>404 - Strona nie istnieje</h1>`));
      }
    } catch (err) {
      res.writeHead(500);
      res.end(templates.renderHTML('Błąd serwera', `<h1>Błąd serwera</h1><p>Wystąpił nieoczekiwany błąd</p>`));
      console.error(err);
    }
  };
};
