import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-divider',
  standalone: true,
  template: `
    <hr [style.border-color]="color()" />
  `,
  styles: [`
    hr {
      border: none;
      border-top: 2px solid;
      margin: 16px 0;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DividerComponent {
  color = input<string>('#ccc');
}
