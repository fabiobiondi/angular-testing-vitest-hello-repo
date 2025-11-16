import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { page } from 'vitest/browser';

describe('App', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [App],
    });
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it("should have the 'angular21-vitest' title", () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    // Access protected property for testing purposes
    expect(app['title']()).toEqual('angular21-vitest');
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const h1 = page.getByRole('heading', { level: 1 });
    expect(h1.query()?.textContent).toContain('Welcome to angular21-vitest!');
  });
});
