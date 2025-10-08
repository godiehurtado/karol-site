// src/main.server.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { provideServerRendering } from '@angular/platform-server';
import { App } from './app/app';
import { appConfig } from './app/app.config';

export default function bootstrap(context: unknown) {
  return bootstrapApplication(
    App,
    {
      providers: [
        ...appConfig.providers!, // Router + Zoneless
        provideServerRendering(), // Providers SSR
      ],
    },
    context as any // <-- pasa el contexto (tipado como any)
  );
}
