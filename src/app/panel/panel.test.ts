import { TestBed, ComponentFixture } from '@angular/core/testing';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Component } from '@angular/core';
import { By } from '@angular/platform-browser';
import { PanelComponent } from './panel';

@Component({
  imports: [PanelComponent],
  template: `
    <app-panel [title]="'Test Panel'" (iconClicked)="onIconClick()">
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

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TestHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should display the title', () => {
    fixture.detectChanges();
    const panelElement = fixture.debugElement.query(By.css('app-panel'));
    const titleElement = panelElement.query(By.css('h2'));
    expect(titleElement.nativeElement.textContent).toBe('Test Panel');
  });

  it('should emit iconClicked event when the icon is clicked', () => {
    fixture.detectChanges();

    const panelElement = fixture.debugElement.query(By.css('app-panel'));
    const iconButton = panelElement.query(By.css('button'));
    iconButton.nativeElement.click();

    expect(component.onIconClick).toHaveBeenCalled();
  });

  it('should project content', () => {
    fixture.detectChanges();

    const panelElement = fixture.debugElement.query(By.css('app-panel'));
    const contentElement = panelElement.query(By.css('.content p'));
    expect(contentElement.nativeElement.textContent).toBe('Some content');
  });
});
