import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../../../core/services/contact.service';

@Component({
  selector: 'app-contact',
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  isLoading = false;
  isSuccess = false;
  errorMessage = '';

  // WhatsApp number (format: country code + number without spaces or special chars)
  whatsappNumber = '+221123456789'; // Replace with actual number

  constructor(private contactService: ContactService) { }

  onSubmit() {
    if (!this.formData.name || !this.formData.email || !this.formData.subject || !this.formData.message) {
      this.errorMessage = 'Please fill in all fields';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.isSuccess = false;

    this.contactService.create(this.formData).subscribe({
      next: () => {
        this.isSuccess = true;
        this.isLoading = false;
        this.formData = { name: '', email: '', subject: '', message: '' };

        setTimeout(() => {
          this.isSuccess = false;
        }, 5000);
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = error.error?.message || 'Failed to send message. Please try again.';
      }
    });
  }

  openWhatsApp() {
    const message = encodeURIComponent('Hello! I would like to get in touch.');
    window.open(`https://wa.me/${this.whatsappNumber}?text=${message}`, '_blank');
  }
}
