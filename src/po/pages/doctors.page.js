const BasePage = require('./base.page');
const DoctorListHeader = require('../components/doctor-list-header.component');
const Modal = require('../components/modal.component');

class DoctorsPage extends BasePage {
  constructor() {
    super('#/doctors');
    this.doctorListHeader = new DoctorListHeader();
    this.addDoctorModal = new Modal();
  }
}

module.exports = DoctorsPage;