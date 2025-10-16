import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  template: `
    <section id="home" class="home-section">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6 order-2 order-lg-1">
            <div class="hero-content animate-fade-in">
              <h1 class="hero-title">
                Hi, I'm <span class="highlight">Sampath M</span> <span class="wave">👋</span>
              </h1>
              <h2 class="hero-subtitle">A Passionate Full-Stack Developer from Chennai</h2>
              <div class="typewriter-container">
                <span class="typewriter-text">{{ currentText }}</span>
                <span class="cursor">|</span>
              </div>
              <div class="cta-buttons">
                <button class="btn btn-primary btn-glow me-3" (click)="scrollToSection('projects')">
                  View My Work
                </button>
                <a href="assets/resume.pdf" download class="btn btn-outline-primary btn-glow">
                  Download Resume
                </a>
              </div>
            </div>
          </div>
          <div class="col-lg-6 order-1 order-lg-2">
            <div class="profile-image-container animate-zoom">
              <div class="glow-ring"></div>
              <img src="assets/images/profile.png" alt="Sampath M" class="profile-image">
            </div>
          </div>
        </div>
      </div>
      
    </section>
  `,
  styles: [`
    .home-section {
      min-height: 100vh;
      display: flex;
      align-items: center;
      padding: 100px 0 50px;
      background: var(--bg-color);
      position: relative;
      overflow: hidden;
    }

    .home-section::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: radial-gradient(circle at 20% 50%, var(--primary-color-alpha), transparent 50%),
                  radial-gradient(circle at 80% 80%, var(--accent-color-alpha), transparent 50%);
      opacity: 0.1;
      animation: pulse 8s ease-in-out infinite;
    }

    @keyframes pulse {
      0%, 100% { opacity: 0.1; }
      50% { opacity: 0.2; }
    }

    .animate-fade-in {
      animation: fadeIn 1s ease-in-out;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .hero-title {
      font-size: 3.5rem;
      font-weight: 700;
      color: var(--text-color);
      margin-bottom: 20px;
      line-height: 1.2;
    }

    .highlight {
      background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .wave {
      display: inline-block;
      animation: wave 1s ease-in-out infinite;
    }

    @keyframes wave {
      0%, 100% { transform: rotate(0deg); }
      25% { transform: rotate(20deg); }
      75% { transform: rotate(-20deg); }
    }

    .hero-subtitle {
      font-size: 1.5rem;
      color: var(--text-secondary);
      margin-bottom: 30px;
    }

    .typewriter-container {
      font-size: 1.3rem;
      color: var(--accent-color);
      height: 40px;
      margin-bottom: 40px;
      font-weight: 600;
    }

    .cursor {
      animation: blink 1s step-end infinite;
    }

    @keyframes blink {
      50% { opacity: 0; }
    }

    .cta-buttons {
      margin-top: 30px;
    }

    .btn-glow {
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
    }

    .btn-glow::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      width: 0;
      height: 0;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.3);
      transform: translate(-50%, -50%);
      transition: width 0.6s, height 0.6s;
    }

    .btn-glow:hover::before {
      width: 300px;
      height: 300px;
    }

    .btn-glow:hover {
      box-shadow: 0 0 30px var(--primary-glow);
      transform: translateY(-3px);
    }

    .profile-image-container {
      position: relative;
      width: 100%;
      max-width: 450px;
      margin: 0 auto;
    }

    .animate-zoom {
      animation: zoomIn 1s ease-in-out;
    }

    @keyframes zoomIn {
      from {
        opacity: 0;
        transform: scale(0.5);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }

    .glow-ring {
      position: absolute;
      top: -20px;
      left: -20px;
      right: -20px;
      bottom: -20px;
      border-radius: 50%;
      background: linear-gradient(45deg, var(--primary-color), var(--accent-color));
      opacity: 0.3;
      animation: rotate 8s linear infinite;
      filter: blur(20px);
    }

    @keyframes rotate {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    .profile-image {
      width: 100%;
      height: auto;
      border-radius: 50%;
      position: relative;
      z-index: 1;
      border: 5px solid var(--primary-color);
      box-shadow: 0 0 50px var(--primary-glow);
      transition: transform 0.3s ease;
    }

    .profile-image:hover {
      transform: scale(1.05);
    }

    .scroll-indicator {
      position: absolute;
      bottom: 30px;
      left: 50%;
      transform: translateX(-50%);
    }

    .mouse {
      width: 25px;
      height: 40px;
      border: 2px solid var(--primary-color);
      border-radius: 20px;
      position: relative;
    }

    .mouse::before {
      content: '';
      width: 4px;
      height: 8px;
      background: var(--primary-color);
      border-radius: 2px;
      position: absolute;
      top: 8px;
      left: 50%;
      transform: translateX(-50%);
      animation: scroll 2s infinite;
    }

    @keyframes scroll {
      0% { top: 8px; opacity: 1; }
      100% { top: 24px; opacity: 0; }
    }

    @media (max-width: 991px) {
      .hero-title {
        font-size: 2.5rem;
      }

      .hero-subtitle {
        font-size: 1.2rem;
      }

      .typewriter-container {
        font-size: 1.1rem;
      }

      .profile-image-container {
        max-width: 350px;
        margin-bottom: 40px;
      }
    }

    @media (max-width: 576px) {
      .hero-title {
        font-size: 2rem;
      }

      .btn {
        width: 100%;
        margin-bottom: 10px;
      }

      .cta-buttons .me-3 {
        margin-right: 0 !important;
      }
    }
  `]
})
export class HomeComponent implements OnInit, OnDestroy {
  texts = ['Java', 'Angular', 'MySQL', 'Spring Boot', 'Web Development'];
  currentText = '';
  textIndex = 0;
  charIndex = 0;
  isDeleting = false;
  typingSpeed = 100;
  private typingInterval: any;

  ngOnInit() {
    this.typeWriter();
  }

  ngOnDestroy() {
    if (this.typingInterval) {
      clearTimeout(this.typingInterval);
    }
  }

  typeWriter() {
    const currentFullText = this.texts[this.textIndex];

    if (this.isDeleting) {
      this.currentText = currentFullText.substring(0, this.charIndex - 1);
      this.charIndex--;
    } else {
      this.currentText = currentFullText.substring(0, this.charIndex + 1);
      this.charIndex++;
    }

    if (!this.isDeleting && this.charIndex === currentFullText.length) {
      this.typingSpeed = 2000;
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.textIndex = (this.textIndex + 1) % this.texts.length;
      this.typingSpeed = 500;
    } else {
      this.typingSpeed = this.isDeleting ? 50 : 100;
    }

    this.typingInterval = setTimeout(() => this.typeWriter(), this.typingSpeed);
  }

  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
