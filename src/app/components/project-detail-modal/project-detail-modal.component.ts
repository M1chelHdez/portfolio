import { CommonModule } from '@angular/common';
import { Component, EventEmitter, HostListener, Input, Output } from '@angular/core';

export interface ProjectDetail {
  title: string;
  status: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: string[];
  screenshots: string[];
  demoUrl?: string;
  repositoryUrl?: string;
}

@Component({
  selector: 'app-project-detail-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project-detail-modal.component.html',
  styleUrl: './project-detail-modal.component.scss'
})
export class ProjectDetailModalComponent {

  @Input() project: ProjectDetail | null = null;

  @Output() close = new EventEmitter<void>();

  closeModal(): void {
    this.close.emit();
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.project) {
      this.closeModal();
    }
  }
}