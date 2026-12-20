
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ProjectDetail,
  ProjectDetailModalComponent
} from '../project-detail-modal/project-detail-modal.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    CommonModule,
    ProjectDetailModalComponent
  ],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {

  selectedProject: ProjectDetail | null = null;

  // PROYECTO 01: Sistema de gestión de extintores
  readonly extinguisherProject: ProjectDetail = {
    title: 'Sistema de gestión de extintores',
    status: 'En desarrollo',
    description:
      'Aplicación web para centralizar la gestión de clientes, extintores y servicios de mantenimiento.',
    problem:
      'Llevar el control de los equipos y conocer en qué etapa se encuentra cada servicio requiere información organizada y fácil de consultar.',
    solution:
      'Un sistema que reúne la información de clientes, equipos y servicios, facilitando el seguimiento de cada extintor durante el proceso.',
    features: [
      'Registro y consulta de clientes.',
      'Administración de extintores.',
      'Seguimiento de recepción, mantenimiento y entrega.',
      'Organización de los servicios.'
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'Angular',
      'PostgreSQL'
    ],
    screenshots: []
  };

  // PROYECTO 02: RITUAL Barber Club
  readonly ritualProject: ProjectDetail = {
    title: 'RITUAL Barber Club',
    status: 'Proyecto terminado',
    description:
      'Sitio web comercial para una barbería, diseñado para presentar sus servicios, transmitir su identidad de marca y facilitar el contacto con sus clientes.',
    problem:
      'Una barbería necesita mostrar sus servicios, precios, estilos y ubicación mediante una experiencia digital atractiva y sencilla.',
    solution:
      'Un sitio web con diseño visual personalizado, catálogo de servicios, galería de estilos y herramientas de atención para orientar a los visitantes.',
    features: [
      'Página de inicio con identidad visual personalizada.',
      'Catálogo de servicios y precios.',
      'Galería de estilos y referencias.',
      'Asistente conversacional para resolver consultas.',
      'Integración con WhatsApp para reservas.',
      'Información de ubicación y horarios.'
    ],
    technologies: [
      'Angular',
      'TypeScript',
      'HTML5',
      'SCSS'
    ],
    screenshots: ['assets/projects/ritual/home.webp',
      'assets/projects/ritual/chatbot.webp'],
    demoUrl:
      'https://ritual-barber-studio-p7j6kjzxj-m1chelhdez.vercel.app/#inicio',
    repositoryUrl:
      'https://github.com/M1chelHdez/ritual-barber-studio'
  };

  // PROYECTO 03: GymFlow
  readonly gymFlowProject: ProjectDetail = {
    title: 'GymFlow - Gym Management System',
    status: 'Demo funcional',
    description:
      'Plataforma web de administración de gimnasios que centraliza la gestión de socios, membresías, productos, inventario, ventas y finanzas.',
    problem:
      'La administración de un gimnasio requiere mantener organizados los socios, sus membresías, los movimientos comerciales y el inventario.',
    solution:
      'Una plataforma administrativa que integra las principales operaciones del gimnasio en un solo sistema, con indicadores y reportes para facilitar su seguimiento.',
    features: [
      'Dashboard con indicadores generales.',
      'Registro y administración de socios.',
      'Gestión de planes y membresías.',
      'Control de productos e inventario.',
      'Registro y consulta de ventas.',
      'Administración financiera y reportes.'
    ],
    technologies: [
      'Java 21',
      'Spring Boot',
      'Angular',
      'PostgreSQL',
      'Spring Security'
    ],
    screenshots: ['assets/projects/gymflow/login.webp',
      'assets/projects/gymflow/dashboard.webp'],
    demoUrl:
      'https://gymflow-dgl.pages.dev/login',
    repositoryUrl:
      'https://github.com/M1chelHdez/GymFlow'
  };

  openProject(project: ProjectDetail): void {
    this.selectedProject = project;
  }

  closeProjectModal(): void {
    this.selectedProject = null;
  }
}
