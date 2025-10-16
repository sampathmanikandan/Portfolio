import { Component, OnInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Skill {
  name: string;
  icon: string;
  level: number;
  color: string;
}

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  template: `
    <section id="skills" class="skills-section">
      <div class="container">
        <h2 class="section-title text-center reveal-on-scroll" [class.revealed]="isRevealed">
          My <span class="highlight">Skills</span>
        </h2>
        <p class="section-subtitle text-center reveal-on-scroll" [class.revealed]="isRevealed">
          Technologies and tools I work with
        </p>
        <div class="row g-4">
          <div class="col-lg-3 col-md-4 col-sm-6" *ngFor="let skill of skills; let i = index">
            <div class="skill-card reveal-on-scroll"
                 [class.revealed]="isRevealed"
                 [style.transition-delay]="(i * 100) + 'ms'">
              <div class="skill-icon" [style.color]="skill.color">
                {{ skill.icon }}
              </div>
              <h4 class="skill-name">{{ skill.name }}</h4>
              <div class="progress-container">
                <div class="progress-bar-custom"
                     [class.animate]="isRevealed"
                     [style.width]="skill.level + '%'"
                     [style.background]="skill.color">
                </div>
              </div>
              <span class="skill-level">{{ skill.level }}%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .skills-section {
      padding: 100px 0;
      background: var(--bg-color);
      position: relative;
      overflow: hidden;
    }

    .skills-section::before {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 50%;
      height: 50%;
      background: radial-gradient(circle at 0% 100%, var(--primary-color-alpha), transparent 70%);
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

    .skill-card {
      background: var(--card-bg);
      border: 1px solid var(--border-color);
      border-radius: 20px;
      padding: 30px;
      text-align: center;
      transition: all 0.4s ease;
      height: 100%;
      position: relative;
      overflow: hidden;
    }

    .skill-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, var(--primary-color-alpha), var(--accent-color-alpha));
      opacity: 0;
      transition: opacity 0.4s ease;
    }

    .skill-card:hover::before {
      opacity: 1;
    }

    .skill-card:hover {
      transform: translateY(-10px) scale(1.03);
      box-shadow: 0 15px 50px var(--shadow-color);
      border-color: var(--primary-color);
    }

    .skill-icon {
      font-size: 4rem;
      margin-bottom: 20px;
      position: relative;
      z-index: 1;
      filter: drop-shadow(0 0 10px currentColor);
      transition: all 0.3s ease;
    }

    .skill-card:hover .skill-icon {
      transform: scale(1.1) rotate(5deg);
      filter: drop-shadow(0 0 20px currentColor);
    }

    .skill-name {
      font-size: 1.3rem;
      font-weight: 600;
      color: var(--text-color);
      margin-bottom: 15px;
      position: relative;
      z-index: 1;
    }

    .progress-container {
      background: var(--bg-secondary);
      border-radius: 10px;
      height: 8px;
      margin-bottom: 10px;
      overflow: hidden;
      position: relative;
      z-index: 1;
    }

    .progress-bar-custom {
      height: 100%;
      border-radius: 10px;
      width: 0;
      transition: width 1.5s ease-out;
      box-shadow: 0 0 15px currentColor;
    }

    .progress-bar-custom.animate {
      animation: glow 2s ease-in-out infinite;
    }

    @keyframes glow {
      0%, 100% { box-shadow: 0 0 10px currentColor; }
      50% { box-shadow: 0 0 20px currentColor; }
    }

    .skill-level {
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--primary-color);
      position: relative;
      z-index: 1;
    }

    @media (max-width: 991px) {
      .section-title {
        font-size: 2.5rem;
      }
    }

    @media (max-width: 576px) {
      .skill-card {
        padding: 25px;
      }

      .skill-icon {
        font-size: 3rem;
      }
    }
  `]
})
export class SkillsComponent implements OnInit {
  isRevealed = false;

  skills: Skill[] = [
    { name: 'Java', icon: '☕', level: 90, color: '#f89820' },
    { name: 'Angular', icon: '🅰️', level: 85, color: '#dd0031' },
    { name: 'MySQL', icon: '🗄️', level: 80, color: '#00758f' },
    { name: 'HTML', icon: '🌐', level: 95, color: '#e34f26' },
    { name: 'CSS', icon: '🎨', level: 90, color: '#1572b6' },
    { name: 'Bootstrap', icon: '🅱️', level: 85, color: '#7952b3' },
    { name: 'Spring Boot', icon: '🍃', level: 80, color: '#6db33f' },
    { name: 'Git', icon: '📦', level: 85, color: '#f05032' },
    { name: 'Jenkins', icon: '⚙️', level: 75, color: '#d24939' }
  ];

  constructor(private elementRef: ElementRef) {}

  ngOnInit() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.isRevealed = true;
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(this.elementRef.nativeElement);
  }
}
