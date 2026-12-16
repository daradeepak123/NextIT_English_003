import { Locator, Page } from '@playwright/test';
import { UIHelper } from '../Utils/UIHelper';

export class DashboardPage {
  readonly heading: Locator;
  readonly pimNavigationLink: Locator;
  readonly timeAtWorkWidget: Locator;
  readonly myActionsWidget: Locator;
  readonly quickLaunchHeading: Locator;

  constructor(page: Page) {
    this.heading = page.getByRole('heading', { name: 'Dashboard', exact: true });
    this.pimNavigationLink = page.getByRole('link', { name: 'PIM', exact: true });
    this.timeAtWorkWidget = page.getByText('Time at Work', { exact: true });
    this.myActionsWidget = page.getByText('My Actions', { exact: true });
    this.quickLaunchHeading = page.getByText('Quick Launch', { exact: true });
  }

  async openPIM(): Promise<void> {
    await UIHelper.clickElement(this.pimNavigationLink);
  }
}
