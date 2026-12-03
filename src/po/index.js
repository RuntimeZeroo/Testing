const DashboardPage = require('./pages/dashboard.page');
const DoctorsPage = require('./pages/doctors.page');

const pages = {
  dashboard: new DashboardPage(),
  doctors: new DoctorsPage(),
};

function page(name) {
  const found = pages[name.toLowerCase()];
  if (!found) throw new Error(`Unknown page: ${name}`);
  return found;
}

module.exports = { page };