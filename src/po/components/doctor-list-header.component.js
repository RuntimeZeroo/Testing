const { $ } = require('@wdio/globals');
const BaseComponent = require('./base.component');

class DoctorListHeader extends BaseComponent {
  constructor() {
    super('body');
  }

  get addNewDoctorBtn() {
    return $('//button[contains(normalize-space(.), "Add New Doctor")]');
  }
}

module.exports = DoctorListHeader;
