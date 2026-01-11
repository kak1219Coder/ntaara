import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactService } from '../../../core/services/contact.service';
import { Contact } from '../../../core/models';

@Component({
  selector: 'app-messages',
  imports: [CommonModule],
  templateUrl: './messages.html',
  styleUrl: './messages.scss',
})
export class MessagesComponent implements OnInit {
  messages: Contact[] = [];
  isLoading = true;
  selectedMessage: Contact | null = null;

  constructor(private contactService: ContactService) { }

  ngOnInit() {
    this.loadMessages();
  }

  loadMessages() {
    this.isLoading = true;
    this.contactService.getAll().subscribe({
      next: (messages) => {
        this.messages = messages.sort((a, b) =>
          new Date(b.created_at || '').getTime() - new Date(a.created_at || '').getTime()
        );
        this.isLoading = false;
      },
      error: () => this.isLoading = false
    });
  }

  viewMessage(message: Contact) {
    this.selectedMessage = message;
    if (!message.is_read) {
      this.contactService.markAsRead(message.id).subscribe({
        next: () => this.loadMessages()
      });
    }
  }

  closeMessage() {
    this.selectedMessage = null;
  }

  deleteMessage(id: number) {
    if (confirm('Are you sure you want to delete this message?')) {
      this.contactService.delete(id).subscribe({
        next: () => {
          this.loadMessages();
          if (this.selectedMessage?.id === id) {
            this.closeMessage();
          }
        }
      });
    }
  }
}
