import { Component, signal, computed } from '@angular/core';

interface FacultyMember {
  name: string;
  role: string;
  subject: string;
  bio: string;
  category: string[];
}

@Component({
  selector: 'app-faculty',
  standalone: true,
  imports: [],
  templateUrl: './faculty.component.html',
  styleUrl: './faculty.component.css'
})
export class FacultyComponent {
  
  faculty: FacultyMember[] = [
    { name: 'Ali Khan', role: 'Primary Coordinator', subject: 'English', category: ['primary', 'languages'], bio: '12 years guiding young learners through literacy and confident communication.' },
    { name: 'Sara Ahmed', role: 'Senior Teacher', subject: 'Mathematics', category: ['secondary', 'mathematics'], bio: 'Specialist in Board exam preparation with a decade of top results.' },
    { name: 'Usman Tariq', role: 'Head of Science', subject: 'Physics & Chemistry', category: ['secondary', 'science'], bio: 'Believes in hands-on experiments over rote learning.' },
    { name: 'Fatima Noor', role: 'Class Teacher', subject: 'General Science', category: ['primary', 'science'], bio: 'Makes science tangible with everyday classroom experiments.' },
    { name: 'Bilal Raza', role: 'Senior Teacher', subject: 'Urdu & Islamiat', category: ['secondary', 'languages'], bio: 'Champions strong reading habits and moral education.' },
    { name: 'Ayesha Khan', role: 'Computer Science Lead', subject: 'Computer Science', category: ['secondary', 'mathematics', 'science'], bio: "Runs the school's coding club and robotics workshops." }
  ];

  activeFilter = signal('all');

  filteredFaculty = computed(() => {
    const filter = this.activeFilter();
    if (filter === 'all') return this.faculty;
    return this.faculty.filter(m => m.category.includes(filter));
  });

  setFilter(filter: string) {
    this.activeFilter.set(filter);
  }
}