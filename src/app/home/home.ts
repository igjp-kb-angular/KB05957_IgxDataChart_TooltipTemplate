import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  IgxDataChartCoreModule,
  IgxDataChartInteractivityModule,
  IgxDataChartScatterCoreModule,
  IgxDataChartScatterModule,
} from 'igniteui-angular-charts';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DecimalPipe, IgxDataChartCoreModule, IgxDataChartScatterCoreModule, IgxDataChartScatterModule, IgxDataChartInteractivityModule],
})
export class Home {
  protected readonly data = signal([
    { x: 0, y: 5000 },
    { x: 1000, y: 5381.100931 },
    { x: 2000, y: 4980.273161 },
    { x: 3000, y: 4620.262054 },
    { x: 4000, y: 4736.513796 },
    { x: 5000, y: 5076.646657 },
    { x: 6000, y: 5444.664559 },
    { x: 7000, y: 5180.487584 },
    { x: 8000, y: 4934.938261 },
    { x: 9000, y: 4945.027392 },
    { x: 10000, y: 4857.79785 },
  ]);
}
