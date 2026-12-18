import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Project } from '../data/portfolio.data';

/**
 * Abstract, data-free illustrations for confidential client projects.
 * They show architecture and the shape of the work, never real screens or data.
 */
@Component({
  selector: 'app-project-visual',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <figure class="frame">
      @switch (id()) {
        @case ('clinical') {
          <div class="arch" role="img" aria-label="Architecture: Angular and DevExtreme front end, ASP.NET REST API, and SQL Server, all deployed on-premise on IIS">
            <div class="boundary">
              <span class="boundary-label">On-premise · IIS</span>
              <div class="tier">
                <span class="tier-kicker">Client</span>
                <span class="tier-name">Angular + DevExtreme</span>
                <span class="tier-sub">User interface modules</span>
              </div>
              <div class="link" aria-hidden="true"><span>REST</span></div>
              <div class="tier">
                <span class="tier-kicker">Service</span>
                <span class="tier-name">ASP.NET · C#</span>
                <span class="tier-sub">API · business logic</span>
              </div>
              <div class="link" aria-hidden="true"><span>T-SQL</span></div>
              <div class="tier tier--accent">
                <span class="tier-kicker">Data</span>
                <span class="tier-name">SQL Server</span>
                <span class="tier-sub">Patient-level cost allocation</span>
              </div>
            </div>
          </div>
        }
        @case ('finance') {
          <div class="dash" role="img" aria-label="Abstract illustration of a finance screen with filters, a data grid and a report chart">
            <div class="dash-bar">
              <span class="pill is-on">Filters</span>
              <span class="pill">Reports</span>
              <span class="grow"></span>
              <span class="ghost-btn"></span>
            </div>
            <div class="dash-body">
              <div class="table">
                @for (r of rows; track $index) {
                  <div class="row" [class.is-head]="$first">
                    <i [style.width.%]="r[0]"></i><i [style.width.%]="r[1]"></i><i [style.width.%]="r[2]"></i>
                  </div>
                }
                <div class="pager"><b></b><b class="on"></b><b></b><b></b></div>
              </div>
              <div class="chart" aria-hidden="true">
                @for (h of bars; track $index) {
                  <span [style.height.%]="h"></span>
                }
              </div>
            </div>
          </div>
        }
      }
      <figcaption>Illustration only. Client screens and data are confidential.</figcaption>
    </figure>
  `,
  styles: `
    :host { display: block; height: 100%; }
    .frame { height: 100%; display: flex; flex-direction: column; gap: 14px; margin: 0; padding: clamp(18px, 3vw, 28px);
      border: 1px solid var(--border); border-radius: var(--radius); background-color: var(--bg-raised);
      background-image: radial-gradient(rgba(255,255,255,.05) 1px, transparent 1px); background-size: 18px 18px; }
    figcaption { margin-top: auto; font-family: var(--font-mono); font-size: 11px; color: var(--text-subtle); }

    /* Architecture */
    .arch { flex: 1; display: grid; place-items: center; }
    .boundary { position: relative; width: 100%; max-width: 380px; display: flex; flex-direction: column; align-items: stretch;
      padding: 28px 18px 18px; border: 1px dashed var(--border-strong); border-radius: var(--radius); }
    .boundary-label { position: absolute; top: -10px; left: 14px; padding: 0 8px; background: var(--bg-raised);
      font-family: var(--font-mono); font-size: 11px; color: var(--accent); letter-spacing: .04em; }
    .tier { display: grid; gap: 2px; padding: 12px 14px; border: 1px solid var(--border-strong); border-radius: var(--radius-sm); background: var(--surface); }
    .tier--accent { border-color: var(--accent-line); background: linear-gradient(180deg, var(--accent-soft), transparent), var(--surface); }
    .tier-kicker { font-family: var(--font-mono); font-size: 10.5px; text-transform: uppercase; letter-spacing: .08em; color: var(--text-subtle); }
    .tier-name { font-size: 14.5px; font-weight: 600; color: var(--text); }
    .tier-sub { font-size: 12.5px; color: var(--text-muted); }
    .link { position: relative; height: 30px; display: grid; place-items: center; }
    .link::before { content: ''; position: absolute; top: 0; bottom: 0; left: 50%; width: 1px; background: var(--border-strong); }
    .link span { position: relative; padding: 1px 7px; border: 1px solid var(--border); border-radius: 999px; background: var(--bg-raised);
      font-family: var(--font-mono); font-size: 10px; color: var(--text-subtle); }

    /* Finance dashboard */
    .dash { flex: 1; display: flex; flex-direction: column; border: 1px solid var(--border-strong); border-radius: var(--radius-sm); background: var(--surface); overflow: hidden; }
    .dash-bar { display: flex; align-items: center; gap: 6px; padding: 10px 12px; border-bottom: 1px solid var(--border); }
    .pill { padding: 3px 9px; border: 1px solid var(--border-strong); border-radius: 999px; font-family: var(--font-mono); font-size: 10.5px; color: var(--text-subtle); }
    .pill.is-on { border-color: var(--accent-line); color: var(--accent-hover); background: var(--accent-soft); }
    .grow { flex: 1; }
    .ghost-btn { width: 54px; height: 20px; border-radius: 4px; background: var(--border); }
    .dash-body { flex: 1; display: grid; grid-template-columns: 1fr; align-content: start; gap: 14px; padding: 14px; }
    .table { display: flex; flex-direction: column; }
    .row { display: grid; grid-template-columns: 1.2fr 1fr .7fr; gap: 10px; align-items: center; padding: 8px 0; border-bottom: 1px solid var(--border); }
    .row i { display: block; height: 6px; border-radius: 3px; background: var(--border-strong); }
    .row.is-head i { background: var(--text-subtle); opacity: .5; height: 5px; }
    .row i:last-child { justify-self: end; }
    .pager { display: flex; gap: 4px; justify-content: flex-end; margin-top: 10px; }
    .pager b { width: 14px; height: 14px; border-radius: 3px; border: 1px solid var(--border-strong); }
    .pager b.on { background: var(--accent); border-color: var(--accent); }
    .chart { order: -1; display: flex; align-items: flex-end; gap: 8px; padding: 12px; border: 1px solid var(--border); border-radius: var(--radius-sm); height: 112px; }
    .chart span { flex: 1; border-radius: 3px 3px 0 0; background: linear-gradient(180deg, var(--accent), rgba(79,140,255,.25)); opacity: .85; }
    @media (max-width: 480px) { .chart { height: 84px; } }
  `,
})
export class ProjectVisual {
  readonly id = input.required<Project['id']>();
  protected readonly rows = [
    [60, 45, 60],
    [80, 55, 70],
    [65, 70, 50],
    [90, 40, 80],
    [70, 60, 55],
    [55, 50, 65],
    [75, 45, 60],
    [60, 65, 70],
  ];
  protected readonly bars = [40, 62, 48, 78, 58, 88, 70, 64, 82, 54, 92, 76];
}
