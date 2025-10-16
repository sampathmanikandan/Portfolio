import { Component, OnInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-resume',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="resume" class="resume-section">
      <div class="container">
        <h2 class="section-title text-center reveal-on-scroll" [class.revealed]="isRevealed">
          My <span class="highlight">Resume</span>
        </h2>
        <p class="section-subtitle text-center reveal-on-scroll" [class.revealed]="isRevealed">
          Download my resume to learn more about my experience and skills
        </p>

        <div class="resume-container reveal-on-scroll" [class.revealed]="isRevealed">
          <div class="resume-card">
            <div class="resume-icon">📄</div>
            <h3 class="resume-title">Professional Resume</h3>
            <p class="resume-description">
              Get a detailed overview of my education, skills, projects, and experience
            </p>
            <div class="resume-actions">
              <a href="assets/resume.pdf" download class="btn btn-primary btn-lg btn-glow me-3">
                <span class="btn-icon">⬇️</span> Download Resume
              </a>
              <button class="btn btn-outline-primary btn-lg btn-glow" (click)="showPreview = !showPreview">
                <span class="btn-icon">👁️</span> {{ showPreview ? 'Hide' : 'Preview' }}
              </button>
            </div>
          </div>
        </div>

        <!-- PDF Preview using iframe -->
        <div class="preview-container" *ngIf="showPreview">
          <div class="preview-card">
            <div class="preview-header">
              <h4>Resume Preview</h4>
              <button class="close-btn" (click)="showPreview = false">✕</button>
            </div>
            <div class="preview-content">
              <iframe 
                src="assets/resume.pdf" 
                width="100%" 
                height="600px" 
                style="border:none;"
                title="Resume Preview">
              </iframe>
            </div>
          </div>
        </div>

      </div>
    </section>
  `,
  styles: [`
    /* Keep your previous CSS as it is */
    .resume-section { padding: 100px 0; background: var(--bg-color); position: relative; overflow: hidden; }
    .section-title { font-size: 3rem; font-weight: 700; margin-bottom: 20px; color: var(--text-color); }
    .section-subtitle { font-size: 1.2rem; color: var(--text-secondary); margin-bottom: 60px; }
    .highlight { background: linear-gradient(90deg, var(--primary-color), var(--accent-color)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
    .reveal-on-scroll { opacity: 0; transform: translateY(50px); transition: all 0.6s ease-out; }
    .reveal-on-scroll.revealed { opacity: 1; transform: translateY(0); }
    .resume-container { max-width: 800px; margin: 0 auto; }
    .resume-card { background: var(--card-bg); border: 2px solid var(--border-color); border-radius: 30px; padding: 60px 40px; text-align: center; position: relative; overflow: hidden; transition: all 0.4s ease; }
    .resume-card:hover { transform: translateY(-10px); box-shadow: 0 25px 70px var(--shadow-color); border-color: var(--primary-color); }
    .resume-icon { font-size: 6rem; margin-bottom: 30px; filter: drop-shadow(0 0 20px var(--primary-glow)); animation: float 3s ease-in-out infinite; }
    @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-20px); } }
    .resume-title { font-size: 2.5rem; font-weight: 700; color: var(--text-color); margin-bottom: 20px; }
    .resume-description { font-size: 1.2rem; line-height: 1.8; color: var(--text-secondary); margin-bottom: 40px; }
    .resume-actions { display: flex; justify-content: center; gap: 15px; }
    .btn-glow { transition: all 0.3s ease; position: relative; overflow: hidden; }
    .btn-glow::before { content: ''; position: absolute; top: 50%; left: 50%; width: 0; height: 0; border-radius: 50%; background: rgba(255, 255, 255, 0.3); transform: translate(-50%, -50%); transition: width 0.6s, height 0.6s; }
    .btn-glow:hover::before { width: 300px; height: 300px; }
    .btn-glow:hover { box-shadow: 0 0 35px var(--primary-glow); transform: translateY(-3px); }
    .btn-icon { margin-right: 8px; }
    .preview-container { margin-top: 40px; animation: fadeIn 0.5s ease-in-out; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
    .preview-card { background: var(--card-bg); border: 1px solid var(--border-color); border-radius: 20px; overflow: hidden; }
    .preview-header { background: linear-gradient(90deg, var(--primary-color), var(--accent-color)); padding: 20px; display: flex; justify-content: space-between; align-items: center; }
    .preview-header h4 { color: #fff; margin: 0; font-size: 1.5rem; font-weight: 600; }
    .close-btn { background: rgba(255, 255, 255, 0.2); border: none; color: #fff; width: 35px; height: 35px; border-radius: 50%; cursor: pointer; font-size: 1.5rem; transition: all 0.3s ease; }
    .close-btn:hover { background: rgba(255, 255, 255, 0.3); transform: rotate(90deg); }
    .preview-content { padding: 0; min-height: 600px; display: flex; align-items: center; justify-content: center; }
    iframe { border-radius: 0 0 20px 20px; }
    @media (max-width: 991px) { .section-title { font-size: 2.5rem; } .resume-card { padding: 40px 30px; } .resume-title { font-size: 2rem; } }
    @media (max-width: 576px) { .resume-actions { flex-direction: column; gap: 15px; } .btn { width: 100%; } }
  `]
})
export class ResumeComponent implements OnInit {
  isRevealed = false;
  showPreview = false;

  constructor(private elementRef: ElementRef) {}

  ngOnInit() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) this.isRevealed = true;
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(this.elementRef.nativeElement);
  }
}
