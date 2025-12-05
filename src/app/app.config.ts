import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { provideHttpClient, withFetch  } from '@angular/common/http';
import { RouteReuseStrategy } from '@angular/router';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // provideZonelessChangeDetection(),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    importProvidersFrom(ReactiveFormsModule),
    provideHttpClient(
      withFetch()   
    ),
    {
      provide: RouteReuseStrategy,
      useClass: class extends RouteReuseStrategy {
        shouldDetach() { return false; }
        store() {}
        shouldAttach() { return false; }
        retrieve() { return null; }
        shouldReuseRoute() { return false; }
      }
    }
  ]
};
