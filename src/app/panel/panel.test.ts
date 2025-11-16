import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { page } from 'vitest/browser';
import { PanelComponent } from './panel';

@Component({
  imports: [PanelComponent],
  template: `
    <app-panel title="Test Panel" (iconClicked)="onIconClick()">
      <p>Some content</p>
    </app-panel>
  `,
})
class TestHostComponent {
  onIconClick = vi.fn();
}

describe('PanelComponent', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let component: TestHostComponent;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [TestHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should display the title', () => {
    const panelElement = page.getByRole('heading', { level: 2 });
    expect(panelElement.query()?.textContent).toBe('Test Panel');
  });

  it('should emit iconClicked event when the icon is clicked', async () => {
    const iconButton = page.getByRole('button');
    await iconButton.click();

    expect(component.onIconClick).toHaveBeenCalled();
  });

  it('should project content', () => {
    const contentElement = page.getByTestId('content-container');
    const contentRendered = contentElement.getByText('Some content');
    expect(contentRendered).toBeTruthy();
    expect(contentRendered.query()?.textContent).toBe('Some content');
  });
});
