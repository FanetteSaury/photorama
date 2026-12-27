import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

bootstrapApplication(class Root {}, {
  providers: [importProvidersFrom(BrowserModule)]
})
  .catch((err) => console.error(err));
