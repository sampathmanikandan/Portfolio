import { Component, OnInit } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './app/components/header/header.component';
import { HomeComponent } from './app/components/home/home.component';
import { AboutComponent } from './app/components/about/about.component';
import { SkillsComponent } from './app/components/skills/skills.component';
import { ProjectsComponent } from './app/components/projects/projects.component';
import { ResumeComponent } from './app/components/resume/resume.component';
import { ContactComponent } from './app/components/contact/contact.component';
import { FooterComponent } from './app/components/footer/footer.component';
import { LoadingSpinnerComponent } from './app/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    HeaderComponent,
    HomeComponent,
    AboutComponent,
    SkillsComponent,
    ProjectsComponent,
    ResumeComponent,
    ContactComponent,
    FooterComponent,
    LoadingSpinnerComponent
  ],
  template: `
    <app-loading-spinner *ngIf="isLoading"></app-loading-spinner>
    <div [class.hidden]="isLoading">
      <app-header></app-header>
      <main>
        <app-home></app-home>
        <app-about></app-about>
        <app-skills></app-skills>
        <app-projects></app-projects>
        <app-resume></app-resume>
        <app-contact></app-contact>
      </main>
      <app-footer></app-footer>
    </div>
  `,
  styles: [`
    .hidden {
      display: none;
    }
  `]
})
export class App implements OnInit {
  isLoading = true;

  ngOnInit() {
    setTimeout(() => {
      this.isLoading = false;
    }, 2000);
  }
}

bootstrapApplication(App);
