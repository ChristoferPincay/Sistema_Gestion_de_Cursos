import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
  });

  it('muestra los cursos recibidos de la API', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const request = TestBed.inject(HttpTestingController).expectOne('/api/curso');
    expect(request.request.method).toBe('GET');
    request.flush([{ id: 7, nombre: 'Álgebra', docente: 'Luisa', estado: true }]);
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Álgebra');
  });

  it('crea un curso en la API y muestra el curso devuelto', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const http = TestBed.inject(HttpTestingController);
    http.expectOne('/api/curso').flush([]);
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    const inputs = page.querySelectorAll<HTMLInputElement>('.card input');
    inputs[0].value = 'Física';
    inputs[0].dispatchEvent(new Event('input'));
    inputs[1].value = 'Laura';
    inputs[1].dispatchEvent(new Event('input'));
    page.querySelector<HTMLButtonElement>('.card button')!.click();

    const request = http.expectOne('/api/curso');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ nombre: 'Física', docente: 'Laura', estado: false });
    request.flush({ id: 8, nombre: 'Física', docente: 'Laura', estado: false });
    await fixture.whenStable();
    expect(page.textContent).toContain('Física');
  });

  it('guarda el cambio de estado en la API', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const http = TestBed.inject(HttpTestingController);
    http.expectOne('/api/curso').flush([{ id: 1, nombre: 'Álgebra', docente: 'Luisa', estado: true }]);
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    page.querySelector<HTMLButtonElement>('.course-list button')!.click();
    const request = http.expectOne('/api/curso/1');
    expect(request.request.method).toBe('PUT');
    expect(request.request.body.estado).toBe(false);
    request.flush({ mensaje: 'Curso actualizado', curso: { id: 1, nombre: 'Álgebra', docente: 'Luisa', estado: false } });
    await fixture.whenStable();
    expect(page.textContent).toContain('Estado: Inactivo');
  });

  it('elimina el curso de la pantalla después de borrarlo en la API', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const http = TestBed.inject(HttpTestingController);
    http.expectOne('/api/curso').flush([{ id: 1, nombre: 'Álgebra', docente: 'Luisa', estado: true }]);
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    page.querySelectorAll<HTMLButtonElement>('.course-list button')[1].click();
    const request = http.expectOne('/api/curso/1');
    expect(request.request.method).toBe('DELETE');
    request.flush({ mensaje: 'Curso eliminado' });
    await fixture.whenStable();
    expect(page.textContent).not.toContain('Álgebra');
  });

  it('avisa cuando no puede cargar la API', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    TestBed.inject(HttpTestingController).expectOne('/api/curso').flush('Error', { status: 502, statusText: 'Bad Gateway' });
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('No se pudo cargar');
  });
});
