import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'corazondelsuroeste';

  paginas = ['inicio', 'discografia', 'biografia', 'avisos-legales'];

  selectedPage = this.paginaDeLaUrl();

  viewClicked(event: string){
    if (event !== this.paginaDeLaUrl()) {
      history.pushState(null, '', event === 'inicio' ? '/' : '/#' + event);
    }
    this.selectedPage = event;
    this.scrollUp();
  }

  // Enlaces con # (como /#avisos-legales) y botones atrás y adelante
  @HostListener('window:popstate')
  urlCambiada() {
    this.selectedPage = this.paginaDeLaUrl();
    this.scrollUp();
  }

  paginaDeLaUrl() {
    const pagina = location.hash.slice(1);
    return this.paginas.includes(pagina) ? pagina : 'inicio';
  }

  scrollUp() {
    window.scrollTo(0, 0);
  }

}
