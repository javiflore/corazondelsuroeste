import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VideoComponent } from './video.component';

describe('VideoComponent', () => {
  let fixture: ComponentFixture<VideoComponent>;
  let html: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VideoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VideoComponent);
    fixture.componentInstance.id = 'MWzPTiVz2NM';
    html = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('no carga YouTube hasta que se pulsa', () => {
    expect(html.querySelector('iframe')).toBeNull();
    expect(html.textContent).toContain('puede usar cookies');
  });

  it('carga el vídeo al pulsarlo', () => {
    html.querySelector('button')!.click();
    fixture.detectChanges();
    expect(html.querySelector('iframe')!.src).toContain('youtube-nocookie.com/embed/MWzPTiVz2NM');
  });
});
