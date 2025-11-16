import { TestBed, ComponentFixture } from '@angular/core/testing';
import { describe, it, expect, beforeEach } from 'vitest';
import { By } from '@angular/platform-browser';
import { DividerComponent } from './divider';

describe('DividerComponent', () => {
  let fixture: ComponentFixture<DividerComponent>;
  let component: DividerComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [DividerComponent],
    }).compileComponents();
2
    fixture = TestBed.createComponent(DividerComponent);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render a hr element', () => {
    fixture.detectChanges();
    const hrElement = fixture.debugElement.query(By.css('hr'));
    expect(hrElement).toBeTruthy();
  });

  it('should apply the default color when no color is provided', () => {
    fixture.detectChanges();
    const hrElement = fixture.debugElement.query(By.css('hr'));
    const borderColor = hrElement.nativeElement.style.borderColor;
    expect(borderColor).toBe('rgb(204, 204, 204)'); // #ccc in rgb
  });

  it('should apply custom color when provided', () => {
    fixture.componentRef.setInput('color', '#ff0000');
    fixture.detectChanges();

    const hrElement = fixture.debugElement.query(By.css('hr'));
    const borderColor = hrElement.nativeElement.style.borderColor;
    expect(borderColor).toBe('rgb(255, 0, 0)'); // #ff0000 in rgb
  });

  it('should update color when input changes', () => {
    fixture.componentRef.setInput('color', '#ff0000');
    fixture.detectChanges();

    let hrElement = fixture.debugElement.query(By.css('hr'));
    expect(hrElement.nativeElement.style.borderColor).toBe('rgb(255, 0, 0)');

    fixture.componentRef.setInput('color', '#00ff00');
    fixture.detectChanges();

    hrElement = fixture.debugElement.query(By.css('hr'));
    expect(hrElement.nativeElement.style.borderColor).toBe('rgb(0, 255, 0)');
  });
});
