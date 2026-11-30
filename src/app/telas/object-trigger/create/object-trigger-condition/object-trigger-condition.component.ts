import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  inject
} from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { ButtonModule } from 'primeng/button';
import { CalendarModule } from 'primeng/calendar';
import { DropdownModule } from 'primeng/dropdown';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';

import { CategoriaCondicao, Operador, operadorExigeValor, operadorUsaIntervalo } from '../../object-trigger.model';
import {
  CondicaoEmEdicao,
  CondicaoForm,
  criarCondicao,
  criarCondicaoForm,
  exibirErro,
  sincronizarCamposCondicao
} from '../../object-trigger-form.factory';
import { ObjectTriggerFieldFkComponent } from '../object-trigger-field-fk/object-trigger-field-fk.component';
import { ObjectTriggerOperatorComponent } from '../object-trigger-operator/object-trigger-operator.component';

let proximoId = 0;

/**
 * Uma condição: Categoria (`app-object-trigger-field-fk`), Operador (`app-object-trigger-operator`)
 * e Valor, dentro do cartão.
 * Recebe a condição e devolve a condição inteira a cada alteração (`conditionChange`), mais a
 * mudança de validade (`validityChange`). Usada em cada linha do bloco de condições.
 */
@Component({
  selector: 'app-object-trigger-condition',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Default,
  imports: [
    NgTemplateOutlet,
    ReactiveFormsModule,
    TranslateModule,
    ButtonModule,
    CalendarModule,
    DropdownModule,
    InputNumberModule,
    InputTextModule,
    ObjectTriggerFieldFkComponent,
    ObjectTriggerOperatorComponent
  ],
  templateUrl: './object-trigger-condition.component.html',
  styleUrl: './object-trigger-condition.component.css'
})
export class ObjectTriggerConditionComponent implements OnChanges {
  /** Condição a exibir e editar. */
  @Input() condition: CondicaoEmEdicao = criarCondicao();
  /** Categorias, para as opções do campo Categoria e os valores do tipo Lista. */
  @Input() objectTriggerFields: CategoriaCondicao[] = [];
  /** Controla se a condição pode ser editada. */
  @Input() enabled = true;

  /** Disparado a cada alteração, com a condição inteira. */
  @Output() conditionChange = new EventEmitter<CondicaoEmEdicao>();
  /** Disparado quando a condição passa de válida para inválida, ou o contrário. */
  @Output() validityChange = new EventEmitter<boolean>();

  protected form: CondicaoForm = criarCondicaoForm();
  /** Última condição emitida: quando volta pelo input, o formulário não é refeito (mantém o "tocado"). */
  private ultimaEmitida: CondicaoEmEdicao | null = null;
  private ultimaValidade = true;
  private inscricao?: Subscription;

  protected readonly uid = `condicao-${proximoId++}`;
  protected readonly exibirErro = exibirErro;
  private readonly translate = inject(TranslateService);

  constructor() {
    this.montarFormulario();
    inject(DestroyRef).onDestroy(() => this.inscricao?.unsubscribe());
  }

  /** Idioma do usuário: define o formato do número (separador decimal e de milhar). */
  protected get idioma(): string {
    return this.translate.currentLang || this.translate.defaultLang;
  }

  ngOnChanges(mudancas: SimpleChanges): void {
    if (mudancas['condition'] && this.condition !== this.ultimaEmitida) {
      this.montarFormulario();
    } else if (mudancas['enabled']) {
      this.aplicarHabilitado();
    }
  }

  private montarFormulario(): void {
    this.inscricao?.unsubscribe();
    this.form = criarCondicaoForm(this.condition);
    this.aplicarHabilitado();
    this.ultimaValidade = this.form.valid;
    this.inscricao = this.form.valueChanges.subscribe(() => this.emitir());
  }

  /** Somente leitura trava tudo; em edição, Operador e Valor seguem a categoria e o operador. */
  private aplicarHabilitado(): void {
    if (this.enabled) {
      this.form.enable({ emitEvent: false });
      sincronizarCamposCondicao(this.form, false);
    } else {
      this.form.disable({ emitEvent: false });
    }
  }

  private emitir(): void {
    if (!this.enabled) {
      return;
    }
    // Devolve a condição recebida com os campos editados; o tipo (AND/OR) é do form
    const condicao: CondicaoEmEdicao = { ...this.condition, ...this.form.getRawValue() };
    this.ultimaEmitida = condicao;
    this.conditionChange.emit(condicao);
    const valida = this.form.valid;
    if (valida !== this.ultimaValidade) {
      this.ultimaValidade = valida;
      this.validityChange.emit(valida);
    }
  }

  protected categoriaDe(form: CondicaoForm): CategoriaCondicao | undefined {
    const id = form.controls.categoriaId.value;
    return this.objectTriggerFields.find(c => c.id === id);
  }

  /** Com o operador escolhido, o campo Valor não se aplica (Presente, Ausente). */
  protected valorNaoSeAplica(form: CondicaoForm): boolean {
    return form.controls.categoriaId.value != null && !operadorExigeValor(form.controls.operador.value);
  }

  /** "Entre" e "Entre ou igual": o Valor vira dois campos (de e até). */
  protected usaIntervalo(form: CondicaoForm): boolean {
    return form.controls.categoriaId.value != null && operadorUsaIntervalo(form.controls.operador.value);
  }

  /**
   * Placeholder do campo Valor: "Não se aplica" com operador sem valor; no intervalo, "De" ou "Até";
   * nos demais casos, o do tipo da categoria.
   */
  protected placeholderValor(form: CondicaoForm, doTipo: string, doIntervalo: string | null): string {
    if (this.valorNaoSeAplica(form)) {
      return 'portal.generic.placeholder.value-not-applicable';
    }
    return doIntervalo ?? doTipo;
  }

  /**
   * Categoria escolhida (`fieldSelected`): os valores anteriores perdem o sentido e são limpos; o
   * operador é mantido (a lista é a mesma para todas as categorias) ou, se ainda não houver, começa em "Igual a".
   */
  protected aoEscolherCategoria(categoria: CategoriaCondicao): void {
    const { categoriaId, operador, valor, valorFim } = this.form.controls;
    categoriaId.setValue(categoria.id, { emitEvent: false });
    if (operador.value == null) {
      operador.setValue('IGUAL', { emitEvent: false });
    }
    valor.reset(null, { emitEvent: false });
    valorFim.reset(null, { emitEvent: false });
    sincronizarCamposCondicao(this.form);
  }

  /** Categoria limpa (`cleared`): a condição volta ao estado Sem categoria. */
  protected aoLimparCategoria(): void {
    const { categoriaId, operador, valor, valorFim } = this.form.controls;
    categoriaId.setValue(null, { emitEvent: false });
    operador.reset(null, { emitEvent: false });
    valor.reset(null, { emitEvent: false });
    valorFim.reset(null, { emitEvent: false });
    sincronizarCamposCondicao(this.form);
  }

  /** Operador escolhido (`operatorSelected`): libera ou bloqueia o campo Valor conforme o operador usa valor. */
  protected aoEscolherOperador(escolhido: Operador): void {
    const { operador } = this.form.controls;
    operador.setValue(escolhido, { emitEvent: false });
    operador.markAsTouched();
    sincronizarCamposCondicao(this.form);
  }
}
