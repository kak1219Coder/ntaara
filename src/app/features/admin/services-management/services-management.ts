import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ServiceService } from '../../../core/services/service.service';
import { Service } from '../../../core/models';

@Component({
  selector: 'app-services-management',
  imports: [CommonModule, FormsModule],
  templateUrl: './services-management.html',
  styleUrl: './services-management.scss',
})
export class ServicesManagementComponent implements OnInit {
  services: Service[] = [];
  isLoading = true;
  showForm = false;
  editingService: Service | null = null;

  formData: Partial<Service> = {
    title: '',
    description: '',
    icon: '',
    is_active: true,
    order: 0
  };

  constructor(private serviceService: ServiceService) { }

  ngOnInit() {
    this.loadServices();
  }

  loadServices() {
    this.isLoading = true;
    this.serviceService.getAll().subscribe({
      next: (services) => {
        this.services = services.sort((a, b) => (a.order || 0) - (b.order || 0));
        this.isLoading = false;
      },
      error: () => this.isLoading = false
    });
  }

  openForm(service?: Service) {
    if (service) {
      this.editingService = service;
      this.formData = { ...service };
    } else {
      this.editingService = null;
      this.formData = {
        title: '',
        description: '',
        icon: '',
        is_active: true,
        order: this.services.length + 1
      };
    }
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
    this.editingService = null;
  }

  saveService() {
    const data = this.formData as Service;

    if (this.editingService) {
      this.serviceService.update(this.editingService.id, data).subscribe({
        next: () => {
          this.loadServices();
          this.closeForm();
        }
      });
    } else {
      this.serviceService.create(data).subscribe({
        next: () => {
          this.loadServices();
          this.closeForm();
        }
      });
    }
  }

  deleteService(id: number) {
    if (confirm('Are you sure you want to delete this service?')) {
      this.serviceService.delete(id).subscribe({
        next: () => this.loadServices()
      });
    }
  }

  toggleActive(service: Service) {
    this.serviceService.update(service.id, { ...service, is_active: !service.is_active }).subscribe({
      next: () => this.loadServices()
    });
  }
}
