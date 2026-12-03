const { $ } = require('@wdio/globals');
const BaseComponent = require('./base.component');

class SideMenu extends BaseComponent {
  constructor() {
    super('body'); // temporary root, replace once you know the real container
  }

  item(name) {
    return $(`//*[normalize-space(text())="${name}"]`);
  }
}

module.exports = SideMenu;