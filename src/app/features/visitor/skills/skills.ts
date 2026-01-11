import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkillService } from '../../../core/services/skill.service';
import { Skill } from '../../../core/models';

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class SkillsComponent implements OnInit {
  technicalSkills: Skill[] = [];
  softSkills: Skill[] = [];
  isLoading = true;

  constructor(private skillService: SkillService) { }

  ngOnInit() {
    this.loadSkills();
  }

  loadSkills() {
    this.isLoading = true;
    this.skillService.getAll({ active_only: true }).subscribe({
      next: (skills) => {
        this.technicalSkills = skills
          .filter(s => s.category === 'technical')
          .sort((a, b) => (a.order || 0) - (b.order || 0));
        this.softSkills = skills
          .filter(s => s.category === 'soft')
          .sort((a, b) => (a.order || 0) - (b.order || 0));
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }
}
