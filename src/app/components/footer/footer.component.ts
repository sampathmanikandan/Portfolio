import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer-theme">
      <div class="container text-center">
        <p>© {{ currentYear }} Sampath M. All rights reserved.</p>
      </div>
    </footer>
  `,
  styles: [`
    .footer-theme {
      background: var(--bg-color);
      backdrop-filter: blur(10px);
      box-shadow: 0 -4px 20px var(--shadow-color);
      color: var(--text-color);
      padding: 20px 0;
      font-weight: 500;
      font-size: 1rem;
      transition: all 0.3s ease;
    }

    .footer-theme p {
      margin: 0;
    }

    @media (max-width: 576px) {
      .footer-theme {
        font-size: 0.9rem;
        padding: 15px 0;
      }
    }
  `]
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
