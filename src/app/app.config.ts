import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { CourseService } from './services/course.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    CourseService 
  ]
};