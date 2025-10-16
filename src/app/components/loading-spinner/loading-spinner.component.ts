import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading-spinner',
  imports: [CommonModule],
  template: `
    <div class="loading-container">
      <div class="loading-spinner">
        <div class="letter-s">S</div>
      </div>
      <p class="loading-text">Loading...</p>
    </div>
  `,
  styles: [`
    .loading-container {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: var(--bg-color);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      z-index: 99999;
    }

    .loading-spinner {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--primary-color), var(--accent-color));
      display: flex;
      align-items: center;
      justify-content: center;
      animation: spin 2s linear infinite, glow-pulse 1.5s ease-in-out infinite;
      box-shadow: 0 0 50px var(--primary-glow);
      position: relative;
    }

    .loading-spinner::before {
      content: '';
      position: absolute;
      top: 10px;
      left: 10px;
      right: 10px;
      bottom: 10px;
      border-radius: 50%;
      background: var(--bg-color);
    }

    .letter-s {
      font-size: 4rem;
      font-weight: 900;
      background: linear-gradient(135deg, var(--primary-color), var(--accent-color));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      position: relative;
      z-index: 1;
      animation: pulse-letter 1.5s ease-in-out infinite;
      filter: drop-shadow(0 0 15px var(--primary-glow));
    }

    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    @keyframes glow-pulse {
      0%, 100% {
        box-shadow: 0 0 30px var(--primary-glow);
      }
      50% {
        box-shadow: 0 0 60px var(--primary-glow), 0 0 80px var(--accent-color);
      }
    }

    @keyframes pulse-letter {
      0%, 100% {
        transform: scale(1);
      }
      50% {
        transform: scale(1.1);
      }
    }

    .loading-text {
      margin-top: 30px;
      font-size: 1.5rem;
      font-weight: 600;
      background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: fade-in-out 1.5s ease-in-out infinite;
    }

    @keyframes fade-in-out {
      0%, 100% { opacity: 0.5; }
      50% { opacity: 1; }
    }
  `]
})
export class LoadingSpinnerComponent {}
