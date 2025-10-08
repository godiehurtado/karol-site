import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app'; // tu componente raíz (sin “Component”)
import { appConfig } from './app/app.config';
// (opcional) hidratación del lado del cliente
import { provideClientHydration } from '@angular/platform-browser';

bootstrapApplication(App, {
  providers: [
    ...appConfig.providers!, // router + zoneless
    provideClientHydration(), // opcional, recomendado con SSR
  ],
}).catch(console.error);
