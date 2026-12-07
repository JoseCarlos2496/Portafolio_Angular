import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../core/i18n';
import { GlowCards } from '../../shared/glow-cards';
import { Icon } from '../../shared/icon';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-projects',
  imports: [GlowCards, Icon, Reveal],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  protected readonly i18n = inject(LanguageService);

  /** Apps primero y luego sitios web; un grupo sin proyectos no se muestra. */
  protected readonly groups = computed(() => {
    const projects = this.i18n.profile().projects;
    return (['app', 'web'] as const)
      .map((kind) => ({ kind, items: projects.filter((p) => p.kind === kind) }))
      .filter((g) => g.items.length > 0);
  });
}
