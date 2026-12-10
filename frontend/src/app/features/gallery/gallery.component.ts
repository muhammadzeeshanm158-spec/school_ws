import { Component, signal, computed, HostListener, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GalleryService } from '../../core/services/gallery.service';

interface GalleryItem {
  id: number;
  cat: string;
  label: string;
  image?: string;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.css'
})
export class GalleryComponent implements OnInit {

  private galleryService = inject(GalleryService);

  // ===== Purani 12 ko bacha ke rakha hai =====
  private staticGallery: GalleryItem[] = [
    { id: 0,  cat: 'campus',     label: 'Main Campus Building' },
    { id: 1,  cat: 'campus',     label: 'School Entrance' },
    { id: 2,  cat: 'classrooms', label: 'Smart Classroom' },
    { id: 3,  cat: 'classrooms', label: 'Science Laboratory' },
    { id: 4,  cat: 'events',     label: 'Annual Day Celebration' },
    { id: 5,  cat: 'events',     label: 'Prize Distribution' },
    { id: 6,  cat: 'sports',     label: 'Football Tournament' },
    { id: 7,  cat: 'sports',     label: 'Sports Day' },
    { id: 8,  cat: 'activities', label: 'Art & Craft Workshop' },
    { id: 9,  cat: 'activities', label: 'Debate Competition' },
    { id: 10, cat: 'students',   label: 'Students in Library' },
    { id: 11, cat: 'students',   label: 'Graduation Batch' },
  ];

  galleryData: GalleryItem[] = [...this.staticGallery];

  activeFilter = signal<string>('all');

  filteredGallery = computed(() => {
    const filter = this.activeFilter();
    if (filter === 'all') return this.galleryData;
    return this.galleryData.filter(item => item.cat === filter);
  });

  setFilter(filter: string) {
    this.activeFilter.set(filter);
    if (this.lightboxIndex() !== null) {
      this.closeLightbox();
    }
  }

  lightboxIndex = signal<number | null>(null);

  currentItem = computed<GalleryItem | null>(() => {
    const idx = this.lightboxIndex();
    if (idx === null) return null;
    return this.galleryData.find(item => item.id === idx) ?? null;
  });

  openLightbox(id: number) {
    this.lightboxIndex.set(id);
    document.body.style.overflow = 'hidden';
  }

  closeLightbox() {
    this.lightboxIndex.set(null);
    document.body.style.overflow = '';
  }

  stepLightbox(direction: 1 | -1) {
    const visible = this.filteredGallery();
    const currentId = this.lightboxIndex();
    if (currentId === null || visible.length === 0) return;
    const currentPos = visible.findIndex(item => item.id === currentId);
    const nextPos = (currentPos + direction + visible.length) % visible.length;
    this.lightboxIndex.set(visible[nextPos].id);
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent) {
    if (this.lightboxIndex() === null) return;
    if (event.key === 'Escape') this.closeLightbox();
    if (event.key === 'ArrowRight') this.stepLightbox(1);
    if (event.key === 'ArrowLeft') this.stepLightbox(-1);
  }

  ngOnInit() {
    this.galleryService.getAll().subscribe({
      next: (data: any[]) => {
        if (data && data.length > 0) {
          const backendGallery = data.map((g: any) => ({
            id: g.id,
            cat: (g.category || 'campus').toLowerCase(),
            label: g.title,
            image: g.image ? this.getImageUrl(g.image) : undefined
          }));
          // ===== FIX - Pehle Backend wali, phir purani 12 =====
          this.galleryData = [...backendGallery, ...this.staticGallery];
        }
      },
      error: (err) => {
        console.log('Gallery backend se nahi aayi, static dikha rahe hain', err);
      }
    });
  }

  // ===== Image ka sahi rasta - News wali tarah =====
  getImageUrl(image: string | undefined): string {
    if (!image) return '';
    // Ulta slash \ ko seedha / karo
    let clean = image.replace(/\\/g, '/');
    if (clean.startsWith('http')) return clean;
    if (clean.startsWith('uploads/')) return `http://localhost:5000/${clean}`;
    if (!clean.includes('/')) return `http://localhost:5000/uploads/${clean}`;
    return `http://localhost:5000/${clean}`;
  }

  getImage(item: GalleryItem): string {
    if (item.image) return this.getImageUrl(item.image);
    return `images/gallery-${item.id + 1}.jpg`;
  }

  // Agar photo nahi mili to toota hua icon chhupao
  onImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    if (img) {
      img.style.display = 'none';
    }
  }
}