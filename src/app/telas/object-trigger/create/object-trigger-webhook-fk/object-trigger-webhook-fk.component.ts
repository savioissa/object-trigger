import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { DropdownModule } from 'primeng/dropdown';

import { Webhook } from '../../object-trigger.model';

/**
 * Seleção de webhook por chave estrangeira: um select com uma linha por webhook, em ordem
 * alfabética do nome, com busca pelo nome. Avisa a escolha (`webhookSelected`) e a limpeza (`cleared`).
 */
@Component({
  selector: 'app-object-trigger-webhook-fk',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Default,
  imports: [FormsModule, TranslateModule, DropdownModule],
  templateUrl: './object-trigger-webhook-fk.component.html',
  styleUrl: './object-trigger-webhook-fk.component.css'
})
export class ObjectTriggerWebhookFkComponent {
  /** Webhooks que preenchem o select. */
  @Input()
  set webhooks(webhooks: Webhook[]) {
    this.opcoes = [...webhooks].sort((a, b) => a.nome.localeCompare(b.nome, 'pt'));
  }
  /** Id do webhook escolhido; sem valor, o select mostra o placeholder. */
  @Input() selectedWebhookId: string | undefined;
  /** Controla se o webhook escolhido pode ser trocado. */
  @Input() enabled = true;

  /** O webhook escolhido mudou. */
  @Output() webhookSelected = new EventEmitter<Webhook>();
  /** O select foi limpo. */
  @Output() cleared = new EventEmitter<void>();

  protected opcoes: Webhook[] = [];

  protected get selecionado(): Webhook | null {
    return this.opcoes.find(w => w.id === this.selectedWebhookId) ?? null;
  }

  protected aoMudar(webhook: Webhook | null): void {
    if (webhook) {
      this.webhookSelected.emit(webhook);
    } else {
      this.cleared.emit();
    }
  }
}
