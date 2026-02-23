import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';   
import { Course } from './models/course.model';
import { CourseService } from './services/course.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  courses: Course[] = [];
  newCourse: any = { name: '', duration: 0, level: 'Básico', status: 'Activo' };

  constructor(private courseService: CourseService) {}

  ngOnInit() {
    this.courses = this.courseService.getCourses();
  }

  saveCourse() {
    this.courseService.addCourse({...this.newCourse});
    this.newCourse = { name: '', duration: 0, level: 'Básico', status: 'Activo' };
    this.courses = this.courseService.getCourses();
  }

toggle(id: number) {
  this.courseService.toggleStatus(id); 
  this.courses = this.courseService.getCourses(); 
}
  remove(id: number) {
    this.courseService.deleteCourse(id);
    this.courses = this.courseService.getCourses();
  }
}