let visitCount = 0;
const ipVisits = {};

function recordVisit(req) {
  const ip = req.connection && req.connection.remoteAddress
    || req.socket && req.socket.remoteAddress
    || req.headers['x-forwarded-for']
    || 'unknown';
  visitCount++;
  ipVisits[ip] = (ipVisits[ip] || 0) + 1;
  return { visitCount, ipVisits };
}

function getIpListHtml() {
  let ipList = '';
  for (const [key, value] of Object.entries(ipVisits)) {
    ipList += `<li>IP: ${key} - Odwiedzin: ${value}</li>`;
  }
  return ipList || '<li>Brak danych</li>';
}

function getVisitCount() {
  return visitCount;
}

module.exports = { recordVisit, getIpListHtml, getVisitCount };
