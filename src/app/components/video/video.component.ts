import { Component, Input } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

/**
 * Vídeo de YouTube que no conecta con YouTube hasta que se pulsa.
 * La carátula se sirve desde esta web: src/assets/videos/<id>.jpg
 */
@Component({
  selector: 'app-video',
  templateUrl: './video.component.html',
  styleUrls: ['./video.component.css']
})
export class VideoComponent {

  @Input() id = '';
  @Input() titulo = '';

  url?: SafeResourceUrl;

  constructor(private sanitizer: DomSanitizer) {}

  reproducir() {
    this.url = this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube-nocookie.com/embed/${encodeURIComponent(this.id)}?autoplay=1`
    );
  }

}
