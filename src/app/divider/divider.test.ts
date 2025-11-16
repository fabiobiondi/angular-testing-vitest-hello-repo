import { inputBinding, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';
import { DividerComponent } from './divider';

describe('DividerComponent', () => {
  let fixture: ComponentFixture<DividerComponent>;
  let component: DividerComponent;
  let colorInput = signal<string>('#ccc');

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [DividerComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DividerComponent, {
      bindings: [inputBinding('color', colorInput)],
    });
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render a hr element', async () => {
    const hrElement = page.getByRole('separator');
    await expect.element(hrElement).toBeTruthy();
  });

  it('should apply the default color when no color is provided', () => {
    const hrElement = page.getByRole('separator');
    const borderColor = hrElement.query()?.style.borderColor;
    expect(borderColor).toBe('rgb(204, 204, 204)'); // #ccc in rgb
  });

  it('should apply custom color when provided', async () => {
    colorInput.set('#ff0000');
    await fixture.whenStable();

    const hrElement = page.getByRole('separator');
    const borderColor = hrElement.query()?.style.borderColor;
    expect(borderColor).toBe('rgb(255, 0, 0)'); // #ff0000 in rgb
  });

  it('should update color when input changes', async () => {
    colorInput.set('#ff0000');
    await fixture.whenStable();

    let hrElement = page.getByRole('separator');
    expect(hrElement.query()?.style.borderColor).toBe('rgb(255, 0, 0)');

    colorInput.set('#00ff00');
    await fixture.whenStable();

    expect(hrElement.query()?.style.borderColor).toBe('rgb(0, 255, 0)');
  });
});
