import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProjectService } from '../../../../core/services/project.service';
import { Project } from '../../../../core/models';

@Component({
  selector: 'app-project-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './project-list.html',
  styleUrl: './project-list.scss',
})
export class ProjectListComponent implements OnInit {
  projects: Project[] = [];
  isLoading = true;
  selectedTech: string | null = null;
  allTechnologies: string[] = [];

  constructor(private projectService: ProjectService) { }

  ngOnInit() {
    this.loadProjects();
  }

  loadProjects() {
    this.isLoading = true;
    this.projectService.getAll({ active_only: true }).subscribe({
      next: (projects) => {
        this.projects = projects;
        this.extractTechnologies();
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  extractTechnologies() {
    const techSet = new Set<string>();
    this.projects.forEach(project => {
      if (project.technologies) {
        project.technologies.forEach(tech => techSet.add(tech));
      }
    });
    this.allTechnologies = Array.from(techSet).sort();
  }

  filterByTech(tech: string | null) {
    this.selectedTech = tech;
  }

  get filteredProjects() {
    if (!this.selectedTech) {
      return this.projects;
    }
    return this.projects.filter(p =>
      p.technologies && p.technologies.includes(this.selectedTech!)
    );
  }
}
