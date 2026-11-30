import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';

import { Webhook } from '../../object-trigger.model';
import { AcaoEmEdicao, criarAcao } from '../../object-trigger-form.factory';
import { ObjectTriggerActionComponent } from '../object-trigger-action/object-trigger-action.component';

/**
 * Lista de ações do gatilho: uma `app-object-trigger-action` por ação, com a lixeira ao lado,
 * e o botão de adicionar. Emite a lista inteira a cada mudança (`actionsChange`) e a validade
 * do grupo (`validityChange`).
 */
@Component({
  selector: 'app-object-trigger-action-group',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Default,
  imports: [TranslateModule, ButtonModule, ObjectTriggerActionComponent],
  templateUrl: './object-trigger-action-group.component.html',
  styleUrl: './object-trigger-action-group.component.css'
})
export class ObjectTriggerActionGroupComponent {
  /** Ações do gatilho. */
  @Input()
  set actions(acoes: AcaoEmEdicao[]) {
    // A lista que o próprio grupo emitiu volta pelo input: nada muda.
    if (acoes === this.ultimaEmitida) {
      return;
    }
    // Lista nova vinda de fora (gatilho carregado ou descartado): o grupo recomeça válido.
    this.acoes = acoes;
    this.validades = acoes.map(() => true);
    this.valido = true;
  }
  get actions(): AcaoEmEdicao[] {
    return this.acoes;
  }

  /** Webhooks cadastrados, repassados a cada ação. */
  @Input() webhooks: Webhook[] = [];
  /** Controla se o grupo pode ser editado (adicionar, remover e editar ações). */
  @Input() enabled = true;

  /** Disparado ao adicionar, remover ou alterar uma ação, com a lista inteira. */
  @Output() actionsChange = new EventEmitter<AcaoEmEdicao[]>();
  /** Disparado quando o grupo passa de válido para inválido, ou o contrário. */
  @Output() validityChange = new EventEmitter<boolean>();

  protected acoes: AcaoEmEdicao[] = [];
  /** Validade de cada ação, na mesma posição da lista; toda ação começa válida. */
  private validades: boolean[] = [];
  private valido = true;
  private ultimaEmitida: AcaoEmEdicao[] | null = null;

  /** Ação nova: tipo "Chamar webhook", sem webhook e sem corpo. */
  protected adicionar(): void {
    this.acoes = [...this.acoes, criarAcao()];
    this.validades = [...this.validades, true];
    this.emitirLista();
  }

  protected remover(indice: number): void {
    this.acoes = this.acoes.filter((_, i) => i !== indice);
    this.validades = this.validades.filter((_, i) => i !== indice);
    this.emitirLista();
    this.atualizarValidade();
  }

  /** `actionChange`: a ação alterada é achada pela posição (ações novas ainda não têm id). */
  protected aoMudarAcao(indice: number, acao: AcaoEmEdicao): void {
    this.acoes = this.acoes.map((a, i) => (i === indice ? acao : a));
    this.emitirLista();
  }

  protected aoMudarValidade(indice: number, valida: boolean): void {
    this.validades = this.validades.map((v, i) => (i === indice ? valida : v));
    this.atualizarValidade();
  }

  private emitirLista(): void {
    this.ultimaEmitida = this.acoes;
    this.actionsChange.emit(this.acoes);
  }

  /** O grupo é válido quando todas as ações são válidas; sem ações, é válido. */
  private atualizarValidade(): void {
    const valido = this.validades.every(Boolean);
    if (valido !== this.valido) {
      this.valido = valido;
      this.validityChange.emit(valido);
    }
  }
}
