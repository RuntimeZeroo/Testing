const { $ } = require('@wdio/globals');
const BaseComponent = require('./base.component');

class Modal extends BaseComponent {
  constructor() {
    super('.e-dialog');
  }

  get closeBtn() {
    return this.rootEl.$('.e-dlg-closeicon-btn');
  }

  // Used by: I click {string} button in modal window
  clickButton(name) {
    if (name.toLowerCase() === 'close') {
      return this.closeBtn.click();
    }
    return this.rootEl.$(`button=${name}`).click();
  }
}

module.exports = Modal;
