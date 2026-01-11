import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ProjectService } from '../../../core/services/project.service';
import { ContactService } from '../../../core/services/contact.service';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class DashboardComponent implements OnInit {
  stats = {
    projects: 0,
    messages: 0,
    unreadMessages: 0
  };

  currentUser: any = null;
  isLoading = true;

  constructor(
    private authService: AuthService,
    private projectService: ProjectService,
    private contactService: ContactService,
    private router: Router
  ) { }

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });

    this.loadStats();
  }

  loadStats() {
    this.isLoading = true;

    // Load projects count
    this.projectService.getAll().subscribe({
      next: (projects) => {
        this.stats.projects = projects.length;
        this.checkLoadingComplete();
      },
      error: () => this.checkLoadingComplete()
    });

    // Load messages count
    this.contactService.getAll().subscribe({
      next: (messages) => {
        this.stats.messages = messages.length;
        this.stats.unreadMessages = messages.filter(m => !m.is_read).length;
        this.checkLoadingComplete();
      },
      error: () => this.checkLoadingComplete()
    });
  }

  private loadedCount = 0;
  checkLoadingComplete() {
    this.loadedCount++;
    if (this.loadedCount >= 2) {
      this.isLoading = false;
    }
  }

  logout() {
    this.authService.logout().subscribe(() => {
      this.router.navigate(['/admin/login']);
    });
  }
}
