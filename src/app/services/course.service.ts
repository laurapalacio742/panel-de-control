import { Injectable } from '@angular/core';
import { Course } from '../models/course.model';

@Injectable({
  providedIn: 'root' 
})
export class CourseService {
  private courses: Course[] = [
    { id: 1, name: 'Angular Básico', duration: 40, level: 'Básico', status: 'Activo' },
    { id: 2, name: 'Introducción a JavaScript', duration: 30, level: 'Básico', status: 'Inactivo' }
  ];

  getCourses() { return this.courses; }
  addCourse(course: Course) { this.courses.push({ ...course, id: Date.now() }); }
  deleteCourse(id: number) { this.courses = this.courses.filter(c => c.id !== id); }
  toggleStatus(id: number) {
    const c = this.courses.find(x => x.id === id);
    if (c) c.status = c.status === 'Activo' ? 'Inactivo' : 'Activo';
  }
}