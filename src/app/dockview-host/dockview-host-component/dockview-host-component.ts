import {
  AfterViewInit,
  Component,
  ElementRef,
  EnvironmentInjector,
  Input,
  OnDestroy,
  Type,
  ViewChild,
  createComponent,
  Output,
  EventEmitter
} from '@angular/core';

import {
  createDockview,
  DockviewApi,
  DockviewOptions,
  DockviewFrameworkOptions,
} from 'dockview-core';

type AngularComponentMap = Record<string, Type<any>>;

@Component({
  selector: 'app-dockview-host',
  standalone: true,
  template: `<div #host class="dockview-host"></div>`,
  styles: [
    `
      :host {
        display: block;
        width: 100%;
        height: 100%;
        min-height: 0;
        min-width: 0;
      }
      .dockview-host {
        width: 100%;
        height: 100%;
      }
    `,
  ],
})
export class DockviewHostComponent implements AfterViewInit, OnDestroy {
  @ViewChild('host', { static: true }) private host!: ElementRef<HTMLDivElement>;

  /** Map from dockview component name -> Angular component type */
  @Input({ required: true }) components!: AngularComponentMap;

  /** Any dockview-core options you want to pass through */
  @Input() options?: DockviewOptions;

  @Output() ready = new EventEmitter<DockviewApi>();

  private api?: DockviewApi;

  constructor(private envInjector: EnvironmentInjector) {}

  ngAfterViewInit(): void {
    if (!this.components) {
      throw new Error('DockviewHostComponent: [components] is required');
    }

    const frameworkOptions: DockviewFrameworkOptions = {
      createComponent: (dockviewComponentOptions) => {
        const componentName = dockviewComponentOptions.name;
        const componentType = this.components[componentName];

        if (!componentType) {
          throw new Error(
            `DockviewHostComponent: No Angular component registered for name "${componentName}". ` +
              `Registered names: ${Object.keys(this.components).join(', ')}`
          );
        }

        // Dockview expects an object with { element, init?, update?, dispose? } (shape can vary slightly by version)
        // We'll implement the common lifecycle methods.
        const container = document.createElement('div');
        container.style.width = '100%';
        container.style.height = '100%';

        // Create Angular component dynamically into our container
        const ref = createComponent(componentType, {
          environmentInjector: this.envInjector,
        });

        // Attach to DOM
        container.appendChild(ref.location.nativeElement);

        // Pass params/data into component instance if you want:
        // dockviewComponentOptions.params is typically where panel params live
        // You can standardize on an input like `params`:
        if ('params' in ref.instance) {
          (ref.instance as any).params = (dockviewComponentOptions as any).params;
          ref.changeDetectorRef.detectChanges();
        }

        return {
          element: container,

          // Called when the panel is first created
          init: () => {
            // no-op; we already created
          },

          // Called when dockview updates this component (params change, etc.)
          update: (newOptions: any) => {
            if ('params' in ref.instance) {
              (ref.instance as any).params = newOptions?.params;
              ref.changeDetectorRef.detectChanges();
            }
          },

          // Called when dockview disposes the panel
          dispose: () => {
            ref.destroy();
          },
        };
      },
    };

    this.api = createDockview(this.host.nativeElement, {
      ...(this.options ?? {}),
      ...frameworkOptions,
    });
    this.ready.emit(this.api);
  }

  ngOnDestroy(): void {
    this.api?.dispose();
  }

  /** Optional: expose Dockview API to parent via a method */
  getApi(): DockviewApi | undefined {
    return this.api;
  }
}

