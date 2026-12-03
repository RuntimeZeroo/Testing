const BasePage = require('./base.page');
const SideMenu = require('../components/side-menu.component');

class DashboardPage extends BasePage {
  constructor() {
    super('#/dashboard');
    this.sideMenu = new SideMenu();
  }
}

module.exports = DashboardPage;