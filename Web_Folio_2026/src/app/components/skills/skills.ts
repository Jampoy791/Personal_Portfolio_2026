import { Component, AfterViewInit, ElementRef, ViewChildren, QueryList, PLATFORM_ID, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills implements AfterViewInit {

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  skills = [
    { icon: 'JS',  name: 'JavaScript',       pct: 57 },
    { icon: 'AG',  name: 'Angular',           pct: 75 },
    { icon: 'CS',  name: 'CSS / Tailwind',    pct: 85 },
    { icon: 'ND',  name: 'Node.js',           pct: 35 },
    { icon: 'GT',  name: 'Git & GitHub',      pct: 85 },
    { icon: 'FG',  name: 'Figma',             pct: 35 },
    { icon: 'A11', name: 'Accessibility',     pct: 70 },
    { icon: 'RS',  name: 'Responsive Design', pct: 65 },
  ];

  @ViewChildren('bar') bars!: QueryList<ElementRef>;

  ngAfterViewInit() {
    // ← this guard is the key fix
    if (!isPlatformBrowser(this.platformId)) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).style.width =
            (entry.target as HTMLElement).dataset['w'] ?? '0%';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    this.bars.forEach(bar => observer.observe(bar.nativeElement));
  }
}
