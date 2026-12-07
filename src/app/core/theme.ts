import { Injectable, effect, signal } from '@angular/core';

export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'theme';

/** Modo claro desactivado temporalmente: la página va solo en oscuro. Para reactivarlo: true aquí y restaurar el script de index.html. */
export const LIGHT_MODE = false;

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly theme = signal<Theme>(this.initialTheme());

  constructor() {
    effect(() => {
      const theme = this.theme();
      document.documentElement.dataset['theme'] = theme;
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch {
        // Almacenamiento no disponible (modo privado): el tema no se recuerda.
      }
    });
  }

  readonly enabled = LIGHT_MODE;

  toggle(): void {
    this.theme.update((t) => (t === 'dark' ? 'light' : 'dark'));
  }

  private initialTheme(): Theme {
    if (!LIGHT_MODE) return 'dark';
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {}
    return matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
}
