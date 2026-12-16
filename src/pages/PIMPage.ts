import { Locator, Page } from '@playwright/test';
import { UIHelper } from '../Utils/UIHelper';

export class PIMPage {
  readonly heading: Locator;
  readonly employeeInformationHeading: Locator;
  readonly employeeListLink: Locator;
  readonly addEmployeeLink: Locator;
  readonly addButton: Locator;
  readonly recordsFound: Locator;
  readonly employeeTable: Locator;
  readonly addEmployeeHeading: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    this.heading = page.getByRole('heading', { name: 'PIM', exact: true });
    this.employeeInformationHeading = page.getByRole('heading', {
      name: 'Employee Information',
      exact: true,
    });
    this.employeeListLink = page.getByRole('link', { name: 'Employee List', exact: true });
    this.addEmployeeLink = page.getByRole('link', { name: 'Add Employee', exact: true });
    this.addButton = page.getByRole('button', { name: /Add/ });
    this.recordsFound = page.getByText(/\(\d+\) Records Found/);
    this.employeeTable = page.getByRole('table');
    this.addEmployeeHeading = page.getByRole('heading', { name: 'Add Employee', exact: true });
    this.firstNameInput = page.getByRole('textbox', { name: 'First Name', exact: true });
    this.lastNameInput = page.getByRole('textbox', { name: 'Last Name', exact: true });
    this.saveButton = page.getByRole('button', { name: 'Save', exact: true });
  }

  async openAddEmployeeForm(): Promise<void> {
    await UIHelper.clickElement(this.addButton);
  }
}
