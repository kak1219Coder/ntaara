import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileService } from '../../../core/services/profile.service';
import { Profile } from '../../../core/models';

@Component({
  selector: 'app-profile-settings',
  imports: [CommonModule, FormsModule],
  templateUrl: './profile-settings.html',
  styleUrl: './profile-settings.scss',
})
export class ProfileSettingsComponent implements OnInit {
  profile: Profile | null = null;
  isLoading = true;
  isSaving = false;

  formData: Partial<Profile> = {
    full_name: '',
    bio: '',
    email: '',
    phone: '',
    social_links: {
      github: '',
      linkedin: '',
      twitter: ''
    },
    cv_url: ''
  };

  constructor(private profileService: ProfileService) { }

  ngOnInit() {
    this.loadProfile();
  }

  loadProfile() {
    this.isLoading = true;
    this.profileService.get().subscribe({
      next: (profile) => {
        this.profile = profile;
        this.formData = {
          ...profile,
          social_links: profile.social_links || { github: '', linkedin: '', twitter: '' }
        };
        this.isLoading = false;
      },
      error: () => this.isLoading = false
    });
  }

  saveProfile() {
    this.isSaving = true;
    const data = this.formData as Profile;

    if (this.profile) {
      this.profileService.update(this.profile.id, data).subscribe({
        next: () => {
          this.isSaving = false;
          this.loadProfile();
          alert('Profile updated successfully!');
        },
        error: () => this.isSaving = false
      });
    } else {
      this.profileService.create(data).subscribe({
        next: () => {
          this.isSaving = false;
          this.loadProfile();
          alert('Profile created successfully!');
        },
        error: () => this.isSaving = false
      });
    }
  }
}
