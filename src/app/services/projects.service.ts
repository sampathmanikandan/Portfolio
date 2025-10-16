import { Injectable } from '@angular/core';

export interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  image: string;
  liveUrl?: string;
  codeUrl?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProjectsService {
  private projects: Project[] = [
    {
      id: 1,
      title: 'Weather App',
      description: 'A responsive weather application with location-based forecasts and interactive charts.',
      techStack: ['Angular', 'TypeScript', 'API Integration',],
      image: 'assets/images/weather-app.jpg',
      liveUrl: 'https://sampath-weather-apps.netlify.app/',
      codeUrl: 'https://github.com/sampathmanikandan/angular-weather-app'
    },
    {
      id: 2,
      title: 'AI Assistant',
      description: 'Built my own personal AI chatbot — a bot that actually knows me! It answers questions about my skills, projects, and more.',
      techStack: ['Reactjs', 'Vite', 'Node Js ', 'Api Integration',],
      image: 'assets/images/ai-assistant.png',
      liveUrl: 'https://sampath-chat-assitant.netlify.app/',
      codeUrl: 'https://github.com/sampathmanikandan/ai-assistant'
    },
    {
      id: 3,
      title: 'Blood Link',
      description: 'Blood Link, a web app that lets users register as blood donors and search for donors nearby instantly — making blood donation faster and more accessible!.',
      techStack: ['Angular', 'TypeScript', 'API Integration', 'Bootstrap'],
      image: 'assets/images/bloodlink.avif',
      liveUrl: '#',
      codeUrl: '#'
    },
    {
      id: 4,
      title: 'Aggriconnect',
      description: 'a full-stack platform that connects farmers directly with retailers, enabling seamless product listing, orders, and eliminating middlemen for better efficiency and profit.',
      techStack: ['Angular', 'SCSS', 'Bootstrap', 'TypeScript'],
      image: 'assets/images/aggriconnect.jpeg',
      liveUrl: '#',
      codeUrl: '#'
    }
  ];

  getProjects(): Project[] {
    return this.projects;
  }
}
