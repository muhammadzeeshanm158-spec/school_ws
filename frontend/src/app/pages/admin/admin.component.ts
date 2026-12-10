import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  LucideAngularModule,
  Pencil,
  Trash2,
  LogOut,
  Plus,
  X,
} from 'lucide-angular';
import { ContactService } from '../../core/services/contact.service';
import { AdmissionService } from '../../core/services/admission.service';
import { AuthService } from '../../core/services/auth.service';
import { NewsService } from '../../core/services/news.service';
import { GalleryService } from '../../core/services/gallery.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css',
})
export class AdminComponent implements OnInit {
  private contactService = inject(ContactService);
  private admissionService = inject(AdmissionService);
  private auth = inject(AuthService);
  private newsService = inject(NewsService);
  private galleryService = inject(GalleryService);

  readonly Pencil = Pencil;
  readonly Trash2 = Trash2;
  readonly LogOut = LogOut;
  readonly Plus = Plus;
  readonly X = X;

  activeTab = signal<'contacts' | 'admissions' | 'news' | 'gallery' | 'fees'>('contacts');
  searchText = signal('');

  contacts: any[] = [];
  admissions: any[] = [];
  newsList: any[] = [];
  galleryList: any[] = [];

  editingItem: any = null;
  editingType: string = '';

  galleryCategories = ['campus', 'classrooms', 'events', 'sports', 'activities', 'students'];

  newNews = { title: '', description: '', news_date: '' };
  newGallery = { title: '', category: '' };
  selectedNewsImage: any = null;
  selectedGalleryImage: any = null;

  showNewsForm = signal(false);
  showGalleryForm = signal(false);

  // ===== NEWS EDIT =====
  editingNews: any = null;
  selectedEditNewsImage: any = null;

  // ===== GALLERY EDIT =====
  editingGallery: any = null;
  selectedEditGalleryImage: any = null;

  // ===== FEES MODULE - GR Number Search =====
  grSearch = '';
  searchedStudent: any = null;
  grError = '';

  // ===== FEES CALCULATION - VALIDATION + CRUD =====
  monthlyFees = 0;
  paidFees = 0;
  pendingFees = 0;
  isEditingFees = false;

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.contactService.getAll().subscribe((data) => (this.contacts = data));
    this.admissionService.getAll().subscribe((data) => (this.admissions = data));
    this.newsService.getAll().subscribe((data) => (this.newsList = data));
    this.galleryService.getAll().subscribe((data) => (this.galleryList = data));
  }

  getImageUrl(image: string | null): string {
    if (!image) return '';
    let clean = image.replace(/\\/g, '/');
    if (clean.startsWith('uploads/')) {
      return `http://localhost:5000/${clean}`;
    }
    if (clean.startsWith('http')) return clean;
    return `http://localhost:5000/uploads/${clean}`;
  }

  switchTab(tab: 'contacts' | 'admissions' | 'news' | 'gallery' | 'fees') {
    this.activeTab.set(tab);
    this.editingItem = null;
    this.editingNews = null;
    this.editingGallery = null;
    this.showNewsForm.set(false);
    this.showGalleryForm.set(false);
  }

  deleteContact(id: number) {
    if (confirm('Kya aap is message ko delete karna chahte ho?')) {
      this.contactService.delete(id).subscribe(() => this.loadData());
    }
  }

  deleteAdmission(id: number) {
    if (confirm('Kya aap is admission ko delete karna chahte ho?')) {
      this.admissionService.delete(id).subscribe(() => this.loadData());
    }
  }

  editContact(item: any) {
    this.editingType = 'contact';
    this.editingItem = { ...item };
  }

  editAdmission(item: any) {
    this.editingType = 'admission';
    this.editingItem = { ...item };
  }

  saveEdit() {
    if (this.editingType === 'contact') {
      this.contactService.update(this.editingItem.id, this.editingItem).subscribe(() => {
        this.editingItem = null;
        this.loadData();
      });
    } else {
      this.admissionService.update(this.editingItem.id, this.editingItem).subscribe(() => {
        this.editingItem = null;
        this.loadData();
      });
    }
  }

  cancelEdit() {
    this.editingItem = null;
  }

  logout() {
    this.auth.logout();
  }

  onNewsImage(event: any) {
    this.selectedNewsImage = event.target.files[0];
  }

  onGalleryImage(event: any) {
    this.selectedGalleryImage = event.target.files[0];
  }

  addNews() {
    if (!this.newNews.title || !this.newNews.description) {
      alert('Title aur Description zaroori hai');
      return;
    }
    const fd = new FormData();
    fd.append('title', this.newNews.title);
    fd.append('description', this.newNews.description);
    fd.append('news_date', this.newNews.news_date);
    if (this.selectedNewsImage) fd.append('image', this.selectedNewsImage);
    this.newsService.create(fd).subscribe(() => {
      this.newNews = { title: '', description: '', news_date: '' };
      this.selectedNewsImage = null;
      this.loadData();
      this.showNewsForm.set(false);
      alert('News add ho gayi ✅');
    });
  }

  addGallery() {
    if (!this.newGallery.title) {
      alert('Title zaroori hai');
      return;
    }
    if (!this.newGallery.category) {
      alert('Category select karo');
      return;
    }
    const fd = new FormData();
    fd.append('title', this.newGallery.title);
    fd.append('category', this.newGallery.category.toLowerCase());
    if (this.selectedGalleryImage) fd.append('image', this.selectedGalleryImage);
    this.galleryService.create(fd).subscribe(() => {
      this.newGallery = { title: '', category: '' };
      this.selectedGalleryImage = null;
      this.loadData();
      this.showGalleryForm.set(false);
      alert('Photo add ho gayi ✅');
    });
  }

  deleteNews(id: number) {
    if (confirm('Kya aap is news ko delete karna chahte ho?')) {
      this.newsService.delete(id).subscribe(() => this.loadData());
    }
  }

  deleteGallery(id: number) {
    if (confirm('Kya aap is photo ko delete karna chahte ho?')) {
      this.galleryService.delete(id).subscribe(() => this.loadData());
    }
  }

  // ===== NEWS EDIT FUNCTIONS =====
  editNews(item: any) {
    this.editingNews = { ...item, news_date: item.news_date ? String(item.news_date).split('T')[0] : '' };
    this.selectedEditNewsImage = null;
    this.showNewsForm.set(false);
  }

  cancelNewsEdit() {
    this.editingNews = null;
    this.selectedEditNewsImage = null;
  }

  onEditNewsImage(event: any) {
    this.selectedEditNewsImage = event.target.files[0];
  }

  saveNewsEdit() {
    if (!this.editingNews.title || !this.editingNews.description) {
      alert('Title aur Description zaroori hai');
      return;
    }
    const fd = new FormData();
    fd.append('title', this.editingNews.title);
    fd.append('description', this.editingNews.description);
    fd.append('news_date', this.editingNews.news_date || '');
    if (this.selectedEditNewsImage) fd.append('image', this.selectedEditNewsImage);
    this.newsService.update(this.editingNews.id, fd).subscribe(() => {
      this.editingNews = null;
      this.selectedEditNewsImage = null;
      this.loadData();
      alert('News update ho gayi ✅');
    });
  }

  // ===== GALLERY EDIT FUNCTIONS =====
  editGallery(item: any) {
    this.editingGallery = { ...item };
    this.selectedEditGalleryImage = null;
    this.showGalleryForm.set(false);
  }

  cancelGalleryEdit() {
    this.editingGallery = null;
    this.selectedEditGalleryImage = null;
  }

  onEditGalleryImage(event: any) {
    this.selectedEditGalleryImage = event.target.files[0];
  }

  saveGalleryEdit() {
    if (!this.editingGallery.title) {
      alert('Title zaroori hai');
      return;
    }
    const fd = new FormData();
    fd.append('title', this.editingGallery.title);
    fd.append('category', (this.editingGallery.category || '').toLowerCase());
    if (this.selectedEditGalleryImage) fd.append('image', this.selectedEditGalleryImage);
    this.galleryService.update(this.editingGallery.id, fd).subscribe(() => {
      this.editingGallery = null;
      this.selectedEditGalleryImage = null;
      this.loadData();
      alert('Photo update ho gayi ✅');
    });
  }

  // ===== FEES - GR SEARCH FUNCTIONS - UPDATED =====
  searchByGr() {
    if (!this.grSearch) {
      alert('GR Number likho - jaise GR-001');
      return;
    }
    this.admissionService.getByGr(this.grSearch.trim()).subscribe({
      next: (data) => {
        this.searchedStudent = data;
        this.grError = '';
        this.monthlyFees = data.monthly_fees || 0;
        this.paidFees = data.paid_fees || 0;
        this.fixNegative();
        this.calculatePending();
        this.isEditingFees = false;
      },
      error: () => {
        this.searchedStudent = null;
        this.grError = 'Is GR Number ka student nahi mila ❌';
      },
    });
  }

  clearGrSearch() {
    this.grSearch = '';
    this.searchedStudent = null;
    this.grError = '';
    this.monthlyFees = 0;
    this.paidFees = 0;
    this.pendingFees = 0;
    this.isEditingFees = false;
  }

  // ===== NEGATIVE ROOKO - 0 SE NEECHE NAHI JAYEGA - NAYA =====
  fixNegative() {
    if (this.monthlyFees < 0 || isNaN(this.monthlyFees)) this.monthlyFees = 0;
    if (this.paidFees < 0 || isNaN(this.paidFees)) this.paidFees = 0;
    if (this.paidFees > this.monthlyFees) this.paidFees = this.monthlyFees;
  }

  // ===== FEES CALCULATION =====
  calculatePending() {
    this.fixNegative();
    this.pendingFees = this.monthlyFees - this.paidFees;
    if (this.pendingFees < 0) this.pendingFees = 0;
  }

  // ===== CREATE / UPDATE - SAVE FEES =====
  saveFees() {
    if (!this.searchedStudent) return;
    this.fixNegative();
    this.calculatePending();
    const data = {
      ...this.searchedStudent,
      monthly_fees: this.monthlyFees,
      paid_fees: this.paidFees,
    };
    this.admissionService.update(this.searchedStudent.id, data).subscribe(() => {
      alert('Fees save ho gayi ✅');
      this.isEditingFees = false;
      this.loadData();
    });
  }


  // ===== DELETE - FEES DELETE KARO =====
  deleteFees() {
    if (!this.searchedStudent) return;
    if (confirm('Kya aap is student ki fees delete (0) karna chahte ho?')) {
      this.monthlyFees = 0;
      this.paidFees = 0;
      this.pendingFees = 0;
      const data = {
        ...this.searchedStudent,
        monthly_fees: 0,
        paid_fees: 0,
      };
      this.admissionService.update(this.searchedStudent.id, data).subscribe(() => {
        alert('Fees delete ho gayi ✅ - Ab 0, 0 ho gayi');
        this.isEditingFees = false;
        this.loadData();
      });
    }
  }

  // ===== PRINT FEES CARD =====
  printFeesCard() {
    window.print();
  }

  get filteredContacts() {
    if (!this.searchText()) return this.contacts;
    const q = this.searchText().toLowerCase();
    return this.contacts.filter((c) => c.name?.toLowerCase().includes(q) || c.email?.toLowerCase().includes(q) || c.subject?.toLowerCase().includes(q));
  }

  get filteredAdmissions() {
    if (!this.searchText()) return this.admissions;
    const q = this.searchText().toLowerCase();
    return this.admissions.filter((a) => a.studentName?.toLowerCase().includes(q) || a.guardianName?.toLowerCase().includes(q) || a.phone?.includes(this.searchText()));
  }

  get filteredNews() {
    if (!this.searchText()) return this.newsList;
    const q = this.searchText().toLowerCase();
    return this.newsList.filter((n) => n.title?.toLowerCase().includes(q));
  }

  get filteredGallery() {
    if (!this.searchText()) return this.galleryList;
    const q = this.searchText().toLowerCase();
    return this.galleryList.filter((g) => g.title?.toLowerCase().includes(q) || g.category?.toLowerCase().includes(q));
  }

  // ===== UPDATE - EDIT FEES BUTTON =====
editFees() {
  this.isEditingFees = true;
}

// ===== CANCEL FEES EDIT - NAYA - Blank fix ke liye =====
cancelFeesEdit() {
  this.isEditingFees = false;
  // Purani wali fees wapas lao
  if (this.searchedStudent) {
    this.monthlyFees = this.searchedStudent.monthly_fees || 0;
    this.paidFees = this.searchedStudent.paid_fees || 0;
    this.calculatePending();
  }
}

// ===== MINUS (-) KEY ROOKO - NAYA =====
blockNegative(event: KeyboardEvent) {
  if (event.key === '-' || event.key === 'e' || event.key === 'E' || event.key === '+') {
    event.preventDefault();
  }
}
}