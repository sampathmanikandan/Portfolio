import { Component, OnInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section id="contact" class="contact-section">
      <div class="container">
        <h2 class="section-title text-center reveal-on-scroll" [class.revealed]="isRevealed">
          Get In <span class="highlight">Touch</span>
        </h2>
        <p class="section-subtitle text-center reveal-on-scroll" [class.revealed]="isRevealed">
          Feel free to reach out to me for any queries or collaboration opportunities
        </p>
        <div class="row">
          <div class="col-lg-6 mb-4 mb-lg-0">
            <div class="contact-info reveal-on-scroll" [class.revealed]="isRevealed">
              <h3 class="contact-info-title">Let's Connect</h3>
              <p class="contact-info-text">
                I'm always open to discussing new projects, creative ideas, or collaborations.
              </p>
              <div class="social-links">
                <a href="mailto:sampathmanikandan27@gmail.com" class="social-link">
                  <i class="fa-solid fa-envelope social-icon"></i>
                  <span class="social-text">sampathmanikandan27&#64;gmail.com</span>
                </a>
                <a href="https://github.com/sampathmanikandan" target="_blank" class="social-link">
                  <i class="fa-brands fa-github social-icon"></i>
                  <span class="social-text">GitHub</span>
                </a>
                <a href="https://www.linkedin.com/in/sampathm2708/" target="_blank" class="social-link">
                  <i class="fa-brands fa-linkedin social-icon"></i>
                  <span class="social-text">LinkedIn</span>
                </a>
                <a href="https://www.instagram.com/sampath._.27" target="_blank" class="social-link">
                  <i class="fa-brands fa-instagram social-icon"></i>
                  <span class="social-text">Instagram</span>
                </a>
              </div>
            </div>
          </div>

          <div class="col-lg-6">
            <div class="contact-form-wrapper reveal-on-scroll" [class.revealed]="isRevealed">
              <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="contact-form" target="_blank" novalidate>
                <div class="form-group">
                  <label for="name" class="form-label">Name</label>
                  <input
                    type="text"
                    id="name"
                    formControlName="name"
                    class="form-control"
                    [class.is-invalid]="contactForm.get('name')?.invalid && contactForm.get('name')?.touched"
                    placeholder="Your Name"
                  />
                  <div class="invalid-feedback" *ngIf="contactForm.get('name')?.invalid && contactForm.get('name')?.touched">
                    Name is required
                  </div>
                </div>

                <div class="form-group">
                  <label for="email" class="form-label">Email</label>
                  <input
                    type="email"
                    id="email"
                    formControlName="email"
                    class="form-control"
                    [class.is-invalid]="contactForm.get('email')?.invalid && contactForm.get('email')?.touched"
                    placeholder="your.email@example.com"
                  />
                  <div class="invalid-feedback" *ngIf="contactForm.get('email')?.invalid && contactForm.get('email')?.touched">
                    Please enter a valid email
                  </div>
                </div>

                <div class="form-group">
                  <label for="message" class="form-label">Message</label>
                  <textarea
                    id="message"
                    formControlName="message"
                    class="form-control"
                    rows="5"
                    [class.is-invalid]="contactForm.get('message')?.invalid && contactForm.get('message')?.touched"
                    placeholder="Your message..."
                  ></textarea>
                  <div class="invalid-feedback" *ngIf="contactForm.get('message')?.invalid && contactForm.get('message')?.touched">
                    Message is required
                  </div>
                </div>

                <button type="submit" class="btn btn-primary btn-lg w-100 btn-glow" [disabled]="contactForm.invalid">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div class="toast-container" *ngIf="showToast">
        <div class="toast-success">
          <span class="toast-icon">✓</span>
          <span class="toast-message">Message sent successfully!</span>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .contact-section { padding: 100px 0; background: var(--bg-secondary); position: relative; overflow: hidden; }
    .contact-section::before { content: ''; position: absolute; bottom: 0; left: 0; width: 100%; height: 50%; background: radial-gradient(circle at 0% 100%, var(--primary-color-alpha), transparent 60%); opacity: 0.05; }
    .section-title { font-size: 3rem; font-weight: 700; margin-bottom: 20px; color: var(--text-color); }
    .section-subtitle { font-size: 1.2rem; color: var(--text-secondary); margin-bottom: 60px; }
    .highlight { background: linear-gradient(90deg, var(--primary-color), var(--accent-color)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
    .reveal-on-scroll { opacity: 0; transform: translateY(50px); transition: all 0.6s ease-out; }
    .reveal-on-scroll.revealed { opacity: 1; transform: translateY(0); }
    .contact-info, .contact-form-wrapper { background: var(--card-bg); border: 1px solid var(--border-color); border-radius: 20px; padding: 40px; height: 100%; }
    .contact-info-title { font-size: 2rem; font-weight: 700; color: var(--text-color); margin-bottom: 20px; }
    .contact-info-text { font-size: 1.1rem; line-height: 1.8; color: var(--text-secondary); margin-bottom: 40px; }
    .social-links { display: flex; flex-direction: column; gap: 20px; }
    .social-link { display: flex; align-items: center; padding: 15px 20px; background: var(--bg-secondary); border: 1px solid var(--border-color); border-radius: 15px; text-decoration: none; transition: all 0.3s ease; }
    .social-link:hover { background: var(--primary-color); border-color: var(--primary-color); transform: translateX(10px); box-shadow: 0 5px 25px var(--primary-glow); }
    .social-icon { font-size: 1.8rem; margin-right: 15px; filter: drop-shadow(0 0 5px var(--primary-glow)); }
    .social-text { font-size: 1.1rem; font-weight: 600; color: var(--text-color); }
    .social-link:hover .social-text { color: #fff; }
    .form-group { margin-bottom: 25px; }
    .form-label { display: block; margin-bottom: 10px; font-weight: 600; color: var(--text-color); font-size: 1rem; }
    .form-control { width: 100%; padding: 15px 20px; background: var(--bg-secondary); border: 2px solid var(--border-color); border-radius: 10px; color: var(--text-color); font-size: 1rem; transition: all 0.3s ease; }
    .form-control:focus { outline: none; border-color: var(--primary-color); box-shadow: 0 0 20px var(--primary-glow); }
    .form-control.is-invalid { border-color: #dc3545; }
    .invalid-feedback { color: #dc3545; font-size: 0.9rem; margin-top: 5px; display: block; }
    .btn-glow { transition: all 0.3s ease; position: relative; overflow: hidden; }
    .btn-glow::before { content: ''; position: absolute; top: 50%; left: 50%; width: 0; height: 0; border-radius: 50%; background: rgba(255,255,255,0.3); transform: translate(-50%, -50%); transition: width 0.6s, height 0.6s; }
    .btn-glow:hover::before { width: 400px; height: 400px; }
    .btn-glow:hover { box-shadow: 0 0 35px var(--primary-glow); transform: translateY(-3px); }
    .btn-glow:disabled { opacity: 0.6; cursor: not-allowed; }
    .toast-container { position: fixed; top: 100px; right: 30px; z-index: 9999; animation: fadeIn 0.5s ease-in-out; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(-20px);} to { opacity: 1; transform: translateY(0);} }
    .toast-success { background: linear-gradient(135deg,#28a745,#20c997); color: #fff; padding: 20px 30px; border-radius: 15px; box-shadow: 0 10px 40px rgba(40,167,69,0.4); display: flex; align-items: center; gap: 15px; }
    .toast-icon { font-size: 1.5rem; font-weight: bold; }
    @media (max-width:991px){ .section-title{font-size:2.5rem;} .contact-info-title{font-size:1.5rem;} }
    @media (max-width:576px){ .contact-form-wrapper,.contact-info{padding:25px;} .toast-container{top:80px; right:15px; left:15px;} }
  `]
})
export class ContactComponent implements OnInit {
  isRevealed = false;
  showToast = false;
  contactForm: FormGroup;

  constructor(private elementRef: ElementRef, private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      message: ['', Validators.required]
    });
  }

  ngOnInit() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) this.isRevealed = true;
      });
    }, { threshold: 0.2 });
    observer.observe(this.elementRef.nativeElement);
  }

  onSubmit() {
    if (this.contactForm.valid) {
      const form = document.createElement('form');
      form.action = 'https://formsubmit.co/sampathmanikandan27@gmail.com';
      form.method = 'POST';
      form.target = '_blank';

      ['name', 'email', 'message'].forEach(field => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = field;
        input.value = this.contactForm.get(field)?.value || '';
        form.appendChild(input);
      });

      const captcha = document.createElement('input');
      captcha.type = 'hidden';
      captcha.name = '_captcha';
      captcha.value = 'false';
      form.appendChild(captcha);

      document.body.appendChild(form);
      form.submit();
      document.body.removeChild(form);

      this.showToast = true;
      this.contactForm.reset();

      setTimeout(() => this.showToast = false, 3000);
    }
  }
}
