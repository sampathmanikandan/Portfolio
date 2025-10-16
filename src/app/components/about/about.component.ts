import { Component, OnInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  template: `
    <section id="about" class="about-section">
      <div class="container">
        <h2 class="section-title text-center reveal-on-scroll" [class.revealed]="isRevealed">
          About <span class="highlight">Me</span>
        </h2>
        <div class="row align-items-center">
          <div class="col-lg-5 mb-4 mb-lg-0">
            <div class="about-image-container reveal-on-scroll" [class.revealed]="isRevealed">
              <div class="image-glow"></div>
              <img src="assets/images/profile.png" alt="Sampath M" class="about-image">
            </div>
          </div>
          <div class="col-lg-7">
            <div class="about-content reveal-on-scroll" [class.revealed]="isRevealed">
              <h3 class="about-subtitle">Full-Stack Developer</h3>
              <p class="about-text">
                Hello! I'm Sampath M, a passionate Full-Stack Developer currently pursuing my studies at
                <strong>Prince Shri Venkateshwara Padmavathy Engineering College (PSVPEC)</strong> in Chennai.
              </p>
              <p class="about-text">
                I specialize in building robust web applications using modern technologies like
                <strong>Java, Angular, Spring Boot, and MySQL</strong>. I love creating elegant solutions
                to complex problems and bringing ideas to life through clean, efficient code.
              </p>
              <p class="about-text">
                My journey in tech is driven by curiosity and a desire to continuously learn and grow.
                Whether it's developing scalable backend systems or crafting beautiful, responsive user
                interfaces, I'm always excited to take on new challenges.
              </p>
              <p class="about-text">
                When I'm not coding, you'll find me exploring new technologies, contributing to open-source
                projects, or sharing my knowledge with the developer community.
              </p>
              <div class="about-highlights">
                <div class="highlight-item">
                  <div class="highlight-icon">🎓</div>
                  <div class="highlight-text">
                    <h4>Education</h4>
                    <p>PSVPEC, Chennai</p>
                  </div>
                </div>
                <div class="highlight-item">
                  <div class="highlight-icon">💼</div>
                  <div class="highlight-text">
                    <h4>Focus</h4>
                    <p>Full-Stack Development</p>
                  </div>
                </div>
                <div class="highlight-item">
                  <div class="highlight-icon">📍</div>
                  <div class="highlight-text">
                    <h4>Location</h4>
                    <p>Chennai, India</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .about-section {
      padding: 100px 0;
      background: var(--bg-secondary);
      position: relative;
      overflow: hidden;
    }

    .about-section::before {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      width: 50%;
      height: 100%;
      background: radial-gradient(circle at 50% 50%, var(--accent-color-alpha), transparent 70%);
      opacity: 0.05;
    }

    .section-title {
      font-size: 3rem;
      font-weight: 700;
      margin-bottom: 60px;
      color: var(--text-color);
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
      transition: all 0.8s ease-out;
    }

    .reveal-on-scroll.revealed {
      opacity: 1;
      transform: translateY(0);
    }

    .about-image-container {
      position: relative;
      max-width: 400px;
      margin: 0 auto;
    }

    .image-glow {
      position: absolute;
      top: -15px;
      left: -15px;
      right: -15px;
      bottom: -15px;
      border-radius: 20px;
      background: linear-gradient(135deg, var(--primary-color), var(--accent-color));
      opacity: 0.3;
      filter: blur(25px);
      animation: glow-pulse 3s ease-in-out infinite;
    }

    @keyframes glow-pulse {
      0%, 100% { opacity: 0.3; }
      50% { opacity: 0.5; }
    }

    .about-image {
      width: 100%;
      height: auto;
      border-radius: 20px;
      position: relative;
      z-index: 1;
      box-shadow: 0 10px 50px var(--shadow-color);
      transition: transform 0.3s ease;
    }

    .about-image:hover {
      transform: scale(1.03);
    }

    .about-subtitle {
      font-size: 2rem;
      font-weight: 700;
      color: var(--primary-color);
      margin-bottom: 20px;
    }

    .about-text {
      font-size: 1.1rem;
      line-height: 1.8;
      color: var(--text-secondary);
      margin-bottom: 20px;
    }

    .about-text strong {
      color: var(--primary-color);
      font-weight: 600;
    }

    .about-highlights {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin-top: 40px;
    }

    .highlight-item {
      display: flex;
      align-items: center;
      padding: 20px;
      background: var(--card-bg);
      border-radius: 15px;
      border: 1px solid var(--border-color);
      transition: all 0.3s ease;
    }

    .highlight-item:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 30px var(--shadow-color);
      border-color: var(--primary-color);
    }

    .highlight-icon {
      font-size: 2.5rem;
      margin-right: 15px;
    }

    .highlight-text h4 {
      font-size: 1.1rem;
      font-weight: 600;
      color: var(--text-color);
      margin-bottom: 5px;
    }

    .highlight-text p {
      font-size: 0.95rem;
      color: var(--text-secondary);
      margin: 0;
    }

    @media (max-width: 991px) {
      .section-title {
        font-size: 2.5rem;
      }

      .about-subtitle {
        font-size: 1.5rem;
      }

      .about-highlights {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AboutComponent implements OnInit {
  isRevealed = false;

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
