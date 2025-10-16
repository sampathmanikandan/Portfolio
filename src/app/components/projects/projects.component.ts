import { Component, OnInit, ElementRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectsService, Project } from '../../services/projects.service';

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  template: `
    <section id="projects" class="projects-section">
      <div class="container">
        <h2 class="section-title text-center reveal-on-scroll" [class.revealed]="isRevealed">
          My <span class="highlight">Projects</span>
        </h2>
        <p class="section-subtitle text-center reveal-on-scroll" [class.revealed]="isRevealed">
          Here are some of my recent works
        </p>
        <div class="row g-4">
          <div class="col-lg-6 col-md-6" *ngFor="let project of projects; let i = index">
            <div class="project-card reveal-on-scroll"
                 [class.revealed]="isRevealed"
                 [style.transition-delay]="(i * 150) + 'ms'">
              <div class="project-image-wrapper">
                <img [src]="project.image" [alt]="project.title" class="project-image">
                <div class="project-overlay">
                  <div class="project-actions">
                    <a [href]="project.liveUrl" class="btn btn-primary btn-glow me-2" target="_blank">
                      Live Demo
                    </a>
                    <a [href]="project.codeUrl" class="btn btn-outline-light btn-glow" target="_blank">
                      View Code
                    </a>
                  </div>
                </div>
              </div>
              <div class="project-content">
                <h3 class="project-title">{{ project.title }}</h3>
                <p class="project-description">{{ project.description }}</p>
                <div class="tech-stack">
                  <span class="tech-badge" *ngFor="let tech of project.techStack">
                    {{ tech }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .projects-section {
      padding: 100px 0;
      background: var(--bg-secondary);
      position: relative;
      overflow: hidden;
    }

    .projects-section::before {
      content: '';
      position: absolute;
      top: 50%;
      right: 0;
      width: 40%;
      height: 40%;
      background: radial-gradient(circle, var(--accent-color-alpha), transparent 70%);
      opacity: 0.05;
    }

    .section-title {
      font-size: 3rem;
      font-weight: 700;
      margin-bottom: 20px;
      color: var(--text-color);
    }

    .section-subtitle {
      font-size: 1.2rem;
      color: var(--text-secondary);
      margin-bottom: 60px;
    }

    .highlight {
      background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .reveal-on-scroll {
      opacity: 0;
      transform: translateY(50px);
      transition: all 0.6s ease-out;
    }

    .reveal-on-scroll.revealed {
      opacity: 1;
      transform: translateY(0);
    }

    .project-card {
      background: var(--card-bg);
      border: 1px solid var(--border-color);
      border-radius: 20px;
      overflow: hidden;
      transition: all 0.4s ease;
      height: 100%;
      display: flex;
      flex-direction: column;
    }

    .project-card:hover {
      transform: translateY(-10px);
      box-shadow: 0 20px 60px var(--shadow-color);
      border-color: var(--primary-color);
    }

    .project-image-wrapper {
      position: relative;
      overflow: hidden;
      height: 250px;
      background: linear-gradient(135deg, var(--primary-color-alpha), var(--accent-color-alpha));
    }

    .project-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
    }

    .project-card:hover .project-image {
      transform: scale(1.1);
    }

    .project-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(106, 13, 173, 0.9);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.4s ease;
    }

    .project-card:hover .project-overlay {
      opacity: 1;
    }

    .project-actions {
      display: flex;
      gap: 10px;
      transform: translateY(20px);
      transition: transform 0.4s ease;
    }

    .project-card:hover .project-actions {
      transform: translateY(0);
    }

    .btn-glow {
      transition: all 0.3s ease;
    }

    .btn-glow:hover {
      box-shadow: 0 0 25px var(--primary-glow);
      transform: translateY(-2px);
    }

    .project-content {
      padding: 25px;
      flex-grow: 1;
      display: flex;
      flex-direction: column;
    }

    .project-title {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--text-color);
      margin-bottom: 15px;
      background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .project-description {
      font-size: 1rem;
      line-height: 1.6;
      color: var(--text-secondary);
      margin-bottom: 20px;
      flex-grow: 1;
    }

    .tech-stack {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    .tech-badge {
      display: inline-block;
      padding: 6px 15px;
      background: var(--bg-secondary);
      border: 1px solid var(--primary-color);
      border-radius: 20px;
      font-size: 0.85rem;
      color: var(--primary-color);
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .tech-badge:hover {
      background: var(--primary-color);
      color: #fff;
      box-shadow: 0 0 15px var(--primary-glow);
      transform: translateY(-2px);
    }

    @media (max-width: 991px) {
      .section-title {
        font-size: 2.5rem;
      }
    }

    @media (max-width: 767px) {
      .project-actions {
        flex-direction: column;
      }

      .btn {
        width: 100%;
      }
    }
  `]
})
export class ProjectsComponent implements OnInit {
  isRevealed = false;
  projects: Project[] = [];
  projectsService = inject(ProjectsService);

  constructor(private elementRef: ElementRef) {}

  ngOnInit() {
    this.projects = this.projectsService.getProjects();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.isRevealed = true;
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(this.elementRef.nativeElement);
  }
}
