import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProfileService } from '../../../core/services/profile.service';
import { ProjectService } from '../../../core/services/project.service';
import { Profile, Project } from '../../../core/models';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent implements OnInit {
  profile: Profile | null = null;
  featuredProjects: Project[] = [];
  isLoading = true;

  constructor(
    private profileService: ProfileService,
    private projectService: ProjectService
  ) { }

  ngOnInit() {
    this.loadProfile();
    this.loadFeaturedProjects();
  }

  loadProfile() {
    this.profileService.get().subscribe({
      next: (profile) => {
        this.profile = profile;
      },
      error: () => {
        // Use default profile if not found
        this.profile = {
          id: 1,
          full_name: 'N Taara',
          bio: 'Full Stack Developer & Creative Problem Solver',
          email: 'contact@ntaara.com',
          social_links: {
            github: 'https://github.com/ntaara',
            linkedin: 'https://linkedin.com/in/ntaara',
            twitter: 'https://twitter.com/ntaara'
          },
          created_at: '',
          updated_at: ''
        };
      }
    });
  }

  loadFeaturedProjects() {
    this.projectService.getAll({ active_only: true }).subscribe({
      next: (projects) => {
        this.featuredProjects = projects.slice(0, 3);
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  downloadCV() {
    if (this.profile?.cv_url) {
      window.open(this.profile.cv_url, '_blank');
    }
  }
}
