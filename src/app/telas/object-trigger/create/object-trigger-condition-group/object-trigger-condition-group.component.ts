import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';

import { CategoriaCondicao } from '../../object-trigger.model';
import { CondicaoEmEdicao, criarCondicao } from '../../object-trigger-form.factory';
import { ObjectTriggerConditionComponent } from '../object-trigger-condition/object-trigger-condition.component';

/**
 * Um bloco de condições do form do gatilho: uma `app-object-trigger-condition` por condição com a
 * lixeira ao lado, e o botão de adicionar. Não tem título nem conhece o tipo (AND/OR): os dois são do form.
 * Emite a lista inteira a cada mudança (`conditionsChange`) e a validade do bloco (`validityChange`).
 */
@Component({
  selector: 'app-object-trigger-condition-group',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Default,
  imports: [TranslateModule, ButtonModule, ObjectTriggerConditionComponent],
  templateUrl: './object-trigger-condition-group.component.html',
  styleUrl: './object-trigger-condition-group.component.css'
})
export class ObjectTriggerConditionGroupComponent {
  /** Condições do bloco. */
  @Input()
  set conditions(condicoes: CondicaoEmEdicao[]) {
    // A lista que o próprio bloco emitiu volta pelo input: nada muda.
    if (condicoes === this.ultimaEmitida) {
      return;
    }
    // Lista nova vinda de fora (gatilho carregado ou descartado): o bloco recomeça válido.
    this.condicoes = condicoes;
    this.validades = condicoes.map(() => true);
    this.valido = true;
  }
  get conditions(): CondicaoEmEdicao[] {
    return this.condicoes;
  }

  /** Categorias, repassadas a cada condição. */
  @Input() objectTriggerFields: CategoriaCondicao[] = [];
  /** Controla se o bloco pode ser editado (adicionar, remover e editar condições). */
  @Input() enabled = true;

  /** Disparado ao adicionar, remover ou alterar uma condição, com a lista inteira do bloco. */
  @Output() conditionsChange = new EventEmitter<CondicaoEmEdicao[]>();
  /** Disparado quando o bloco passa de válido para inválido, ou o contrário. */
  @Output() validityChange = new EventEmitter<boolean>();

  protected condicoes: CondicaoEmEdicao[] = [];
  /** Validade de cada condição, na mesma posição da lista; toda condição começa válida. */
  private validades: boolean[] = [];
  private valido = true;
  private ultimaEmitida: CondicaoEmEdicao[] | null = null;

  /** Condição nova: categoria, operador e valores vazios; o tipo é do form. */
  protected adicionar(): void {
    this.condicoes = [...this.condicoes, criarCondicao()];
    this.validades = [...this.validades, true];
    this.emitirLista();
  }

  protected remover(indice: number): void {
    this.condicoes = this.condicoes.filter((_, i) => i !== indice);
    this.validades = this.validades.filter((_, i) => i !== indice);
    this.emitirLista();
    this.atualizarValidade();
  }

  /** `conditionChange`: a condição alterada é achada pela posição (condições novas ainda não têm id). */
  protected aoMudarCondicao(indice: number, condicao: CondicaoEmEdicao): void {
    this.condicoes = this.condicoes.map((c, i) => (i === indice ? condicao : c));
    this.emitirLista();
  }

  protected aoMudarValidade(indice: number, valida: boolean): void {
    this.validades = this.validades.map((v, i) => (i === indice ? valida : v));
    this.atualizarValidade();
  }

  private emitirLista(): void {
    this.ultimaEmitida = this.condicoes;
    this.conditionsChange.emit(this.condicoes);
  }

  /** O bloco é válido quando todas as condições são válidas; sem condições, é válido. */
  private atualizarValidade(): void {
    const valido = this.validades.every(Boolean);
    if (valido !== this.valido) {
      this.valido = valido;
      this.validityChange.emit(valido);
    }
  }
}
