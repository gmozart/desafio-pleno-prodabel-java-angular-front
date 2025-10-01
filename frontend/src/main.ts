import { importProvidersFrom } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';

import { LoginComponent } from './app/pages/login/login.component';
import { routes } from './app/app.routes';

bootstrapApplication(LoginComponent, {
  providers: [
    provideRouter(routes),
    importProvidersFrom(HttpClientModule),
  ],
})
.catch(err => console.error(err));
