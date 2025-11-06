const fs = require('fs').promises;
const path = require('path');

const guestsFile = path.join(__dirname, '..', 'guests.json');

async function readGuests() {
  try {
    const data = await fs.readFile(guestsFile, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}

async function writeGuests(guests) {
  await fs.writeFile(guestsFile, JSON.stringify(guests, null, 2));
}

async function addGuest(name) {
  const now = new Date().toISOString();
  const guests = await readGuests();
  const guest = { name, date: now };
  guests.push(guest);
  await writeGuests(guests);
  return guest;
}

async function removeGuest(name) {
  let guests = await readGuests();
  const initialLength = guests.length;
  guests = guests.filter(g => g.name !== name);
  if (guests.length === initialLength) return false;
  await writeGuests(guests);
  return true;
}

async function clearGuests() {
  await writeGuests([]);
}

module.exports = {
  readGuests,
  writeGuests,
  addGuest,
  removeGuest,
  clearGuests,
};
