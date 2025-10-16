import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  template: `
    <nav class="navbar navbar-expand-lg navbar-custom sticky-top">
      <div class="container">
        <a class="navbar-brand brand-glow" href="#">Sampath M | Portfolio</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <a class="nav-link" href="#home" (click)="scrollToSection($event, 'home')">Home</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#about" (click)="scrollToSection($event, 'about')">About</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#skills" (click)="scrollToSection($event, 'skills')">Skills</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#projects" (click)="scrollToSection($event, 'projects')">Projects</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#resume" (click)="scrollToSection($event, 'resume')">Resume</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#contact" (click)="scrollToSection($event, 'contact')">Contact</a>
            </li>
            <li class="nav-item">
              <button class="theme-toggle" (click)="toggleTheme()" [attr.aria-label]="themeService.isDarkMode() ? 'Switch to light mode' : 'Switch to dark mode'">
                <span class="theme-icon">{{ themeService.isDarkMode() ? '☀️' : '🌙' }}</span>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar-custom {
      background: var(--bg-color);
      backdrop-filter: blur(10px);
      box-shadow: 0 4px 20px var(--shadow-color);
      transition: all 0.3s ease;
    }

    .navbar-brand {
      font-weight: 700;
      font-size: 1.5rem;
      color: var(--primary-color);
      transition: all 0.3s ease;
    }

    .brand-glow {
      text-shadow: 0 0 10px var(--primary-glow);
    }

    .nav-link {
      color: var(--text-color);
      font-weight: 500;
      margin: 0 10px;
      position: relative;
      transition: all 0.3s ease;
    }

    .nav-link::after {
      content: '';
      position: absolute;
      bottom: -5px;
      left: 0;
      width: 0;
      height: 2px;
      background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
      transition: width 0.3s ease;
    }

    .nav-link:hover::after,
    .nav-link.active::after {
      width: 100%;
    }

    .nav-link:hover {
      color: var(--primary-color);
      text-shadow: 0 0 10px var(--primary-glow);
    }

    .theme-toggle {
      background: transparent;
      border: 2px solid var(--primary-color);
      border-radius: 50%;
      width: 40px;
      height: 40px;
      cursor: pointer;
      margin-left: 15px;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .theme-toggle:hover {
      background: var(--primary-color);
      box-shadow: 0 0 20px var(--primary-glow);
      transform: rotate(180deg);
    }

    .theme-icon {
      font-size: 1.2rem;
    }

    @media (max-width: 991px) {
      .theme-toggle {
        margin-left: 0;
        margin-top: 10px;
      }
    }
  `]
})
export class HeaderComponent {
  themeService = inject(ThemeService);

  toggleTheme() {
    this.themeService.toggleTheme();
  }

  scrollToSection(event: Event, sectionId: string) {
    event.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
