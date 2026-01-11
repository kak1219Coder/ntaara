import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SkillService } from '../../../core/services/skill.service';
import { Skill } from '../../../core/models';

@Component({
  selector: 'app-skills-management',
  imports: [CommonModule, FormsModule],
  templateUrl: './skills-management.html',
  styleUrl: './skills-management.scss',
})
export class SkillsManagementComponent implements OnInit {
  skills: Skill[] = [];
  isLoading = true;
  showForm = false;
  editingSkill: Skill | null = null;

  formData: Partial<Skill> = {
    name: '',
    category: 'technical',
    proficiency_level: 50,
    is_active: true,
    order: 0
  };

  constructor(private skillService: SkillService) { }

  ngOnInit() {
    this.loadSkills();
  }

  loadSkills() {
    this.isLoading = true;
    this.skillService.getAll().subscribe({
      next: (skills) => {
        this.skills = skills.sort((a, b) => (a.order || 0) - (b.order || 0));
        this.isLoading = false;
      },
      error: () => this.isLoading = false
    });
  }

  openForm(skill?: Skill) {
    if (skill) {
      this.editingSkill = skill;
      this.formData = { ...skill };
    } else {
      this.editingSkill = null;
      this.formData = {
        name: '',
        category: 'technical',
        proficiency_level: 50,
        is_active: true,
        order: this.skills.length + 1
      };
    }
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
    this.editingSkill = null;
  }

  saveSkill() {
    const data = this.formData as Skill;

    if (this.editingSkill) {
      this.skillService.update(this.editingSkill.id, data).subscribe({
        next: () => {
          this.loadSkills();
          this.closeForm();
        }
      });
    } else {
      this.skillService.create(data).subscribe({
        next: () => {
          this.loadSkills();
          this.closeForm();
        }
      });
    }
  }

  deleteSkill(id: number) {
    if (confirm('Are you sure you want to delete this skill?')) {
      this.skillService.delete(id).subscribe({
        next: () => this.loadSkills()
      });
    }
  }

  toggleActive(skill: Skill) {
    this.skillService.update(skill.id, { ...skill, is_active: !skill.is_active }).subscribe({
      next: () => this.loadSkills()
    });
  }
}
