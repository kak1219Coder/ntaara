import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProjectService } from '../../../core/services/project.service';
import { Project } from '../../../core/models';

@Component({
  selector: 'app-projects-management',
  imports: [CommonModule, FormsModule],
  templateUrl: './projects-management.html',
  styleUrl: './projects-management.scss',
})
export class ProjectsManagementComponent implements OnInit {
  projects: Project[] = [];
  isLoading = true;
  showForm = false;
  editingProject: Project | null = null;

  formData: Partial<Project> = {
    title: '',
    description: '',
    technologies: [],
    github_link: '',
    live_link: '',
    image_url: '',
    is_active: true
  };

  techInput = '';

  constructor(private projectService: ProjectService) { }

  ngOnInit() {
    this.loadProjects();
  }

  loadProjects() {
    this.isLoading = true;
    this.projectService.getAll().subscribe({
      next: (projects) => {
        this.projects = projects;
        this.isLoading = false;
      },
      error: () => this.isLoading = false
    });
  }

  openForm(project?: Project) {
    if (project) {
      this.editingProject = project;
      this.formData = { ...project };
    } else {
      this.editingProject = null;
      this.formData = {
        title: '',
        description: '',
        technologies: [],
        github_link: '',
        live_link: '',
        image_url: '',
        is_active: true
      };
    }
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
    this.editingProject = null;
  }

  addTech() {
    if (this.techInput.trim() && !this.formData.technologies?.includes(this.techInput.trim())) {
      this.formData.technologies = [...(this.formData.technologies || []), this.techInput.trim()];
      this.techInput = '';
    }
  }

  removeTech(tech: string) {
    this.formData.technologies = this.formData.technologies?.filter(t => t !== tech);
  }

  saveProject() {
    const data = this.formData as Project;

    if (this.editingProject) {
      this.projectService.update(this.editingProject.id, data).subscribe({
        next: () => {
          this.loadProjects();
          this.closeForm();
        }
      });
    } else {
      this.projectService.create(data).subscribe({
        next: () => {
          this.loadProjects();
          this.closeForm();
        }
      });
    }
  }

  deleteProject(id: number) {
    if (confirm('Are you sure you want to delete this project?')) {
      this.projectService.delete(id).subscribe({
        next: () => this.loadProjects()
      });
    }
  }

  toggleActive(project: Project) {
    this.projectService.update(project.id, { ...project, is_active: !project.is_active }).subscribe({
      next: () => this.loadProjects()
    });
  }
}
