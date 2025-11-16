import { ChangeDetectionStrategy, Component, output, input } from '@angular/core';

@Component({
  selector: 'app-panel',
  standalone: true,
  template: `
    <div class="panel">
      <div class="header">
        <h2>{{ title() }}</h2>
        <button (click)="iconClicked.emit()">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="1" />
            <circle cx="12" cy="5" r="1" />
            <circle cx="12" cy="19" r="1" />
          </svg>
        </button>
      </div>
      <div data-testid="content-container" class="content">
        <ng-content></ng-content>
      </div>
    </div>
  `,
  styles: [`
    .panel {
      border: 1px solid #ccc;
      border-radius: 8px;
      overflow: hidden;
      margin: 16px;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background-color: #f0f0f0;
      padding: 8px 16px;
    }
    .header h2 {
      margin: 0;
      font-size: 1.2em;
    }
    .header button {
      background: none;
      border: none;
      cursor: pointer;
      padding: 4px;
    }
    .content {
      padding: 16px;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PanelComponent {
  title = input.required<string>();
  iconClicked = output<void>();
}
