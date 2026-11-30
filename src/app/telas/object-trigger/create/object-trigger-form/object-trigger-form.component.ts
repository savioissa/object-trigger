import { ChangeDetectionStrategy, Component, DestroyRef, Input, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { PrimeNGConfig } from 'primeng/api';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { SkeletonModule } from 'primeng/skeleton';

import { CategoriaCondicao, STATUS_OBJECT_TRIGGER, TAG_STATUS, TAG_TIPO_CONDICAO, Webhook } from '../../object-trigger.model';
import { ListaControle, ObjectTriggerForm, exibirErro, informarValidadeLista } from '../../object-trigger-form.factory';
import { ObjectTriggerActionGroupComponent } from '../object-trigger-action-group/object-trigger-action-group.component';
import { ObjectTriggerConditionGroupComponent } from '../object-trigger-condition-group/object-trigger-condition-group.component';

let proximoId = 0;

/**
 * Formulário do gatilho: dados gerais, Condições e Ações.
 * Usado pela página de criação (`app-object-trigger-create`) e pela página do gatilho
 * (`app-object-trigger-home`), que o mostra em somente leitura até o usuário clicar em "Editar".
 */
@Component({
  selector: 'app-object-trigger-form',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Default,
  imports: [
    ReactiveFormsModule,
    TranslateModule,
    DropdownModule,
    InputTextModule,
    InputTextareaModule,
    SkeletonModule,
    ObjectTriggerActionGroupComponent,
    ObjectTriggerConditionGroupComponent
  ],
  templateUrl: './object-trigger-form.component.html',
  styleUrl: './object-trigger-form.component.css'
})
export class ObjectTriggerFormComponent implements OnInit {
  private readonly translate = inject(TranslateService);
  private readonly primengConfig = inject(PrimeNGConfig);
  private readonly destroyRef = inject(DestroyRef);

  /** Formulário do gatilho, criado pela página que usa o componente. */
  @Input({ required: true }) form!: ObjectTriggerForm;
  /** Categorias (uma por campo, sem grupos), repassadas aos blocos de condições. */
  @Input() objectTriggerFields: CategoriaCondicao[] = [];
  /** Webhooks cadastrados, repassados ao grupo de ações. */
  @Input() webhooks: Webhook[] = [];
  /** Enquanto as opções (e, na página do gatilho, o próprio gatilho) são buscadas: skeleton. */
  @Input() loading = false;
  /** Controla se o formulário pode ser editado (campos, adicionar e remover condições e ações). */
  @Input() enabled = true;

  protected readonly uid = `object-trigger-${proximoId++}`;
  protected readonly statusOpcoes = STATUS_OBJECT_TRIGGER;
  protected readonly tagStatus: Record<string, string> = TAG_STATUS;
  /** Título de cada bloco de condições: o tipo (AND/OR) é do form, não do bloco. */
  protected readonly tagTipoCondicao = TAG_TIPO_CONDICAO;
  protected readonly exibirErro = exibirErro;

  /** `conditionsChange` de um bloco ou `actionsChange` do grupo de ações: a lista inteira passa a valer no formulário. */
  protected aoMudarLista<T>(controle: ListaControle<T>, itens: T[]): void {
    controle.setValue(itens);
    controle.markAsDirty();
  }

  /** `validityChange` de um bloco ou do grupo de ações: decide, junto com o resto do formulário, se "Criar"/"Salvar" habilita. */
  protected aoMudarValidade<T>(controle: ListaControle<T>, valido: boolean): void {
    informarValidadeLista(controle, valido);
  }

  ngOnInit(): void {
    this.aplicarTraducaoPrimeng();
    this.translate.onLangChange
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.aplicarTraducaoPrimeng());
  }

  /** Textos internos do PrimeNG (calendário e listas sem resultado) vêm das tags da planilha. */
  private aplicarTraducaoPrimeng(): void {
    const t = (tag: string): string => this.translate.instant(tag);
    if (t('dateFormat') === 'dateFormat') {
      return; // traduções ainda não carregadas, ou "Exibir tags" ligado
    }
    const lista = (prefixo: string, quantidade: number): string[] =>
      Array.from({ length: quantidade }, (_, i) => t(`${prefixo}.${i}`));
    const semResultado = t('portal.generic.results-not-found');
    this.primengConfig.setTranslation({
      monthNames: lista('monthNames', 12),
      monthNamesShort: lista('monthNamesShort', 12),
      dayNamesMin: lista('dayNamesMin', 7),
      firstDayOfWeek: Number(t('firstDayOfWeek')),
      dateFormat: t('dateFormat'),
      emptyMessage: semResultado,
      emptyFilterMessage: semResultado
    });
  }
}
