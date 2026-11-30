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
import { TranslateModule } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { DropdownModule } from 'primeng/dropdown';

import { TAG_TIPO_ACAO, TIPOS_ACAO, Webhook } from '../../object-trigger.model';
import {
  AcaoEmEdicao,
  AcaoForm,
  criarAcao,
  criarAcaoForm,
  exibirErro,
  sincronizarCorpoAcao
} from '../../object-trigger-form.factory';
import { ObjectTriggerJsonEditorComponent } from '../object-trigger-json-editor/object-trigger-json-editor.component';
import { ObjectTriggerWebhookFkComponent } from '../object-trigger-webhook-fk/object-trigger-webhook-fk.component';

let proximoId = 0;

/**
 * Card de uma ação do tipo "Chamar webhook": escolha do webhook (`app-object-trigger-webhook-fk`),
 * detalhes e corpo da requisição. Recebe a ação e devolve a ação inteira a cada alteração
 * (`actionChange`), mais a mudança de validade (`validityChange`). Usado em cada linha de
 * `app-object-trigger-action-group`, que traz a lixeira ao lado.
 */
@Component({
  selector: 'app-object-trigger-action',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Default,
  imports: [
    ReactiveFormsModule,
    TranslateModule,
    DropdownModule,
    ObjectTriggerJsonEditorComponent,
    ObjectTriggerWebhookFkComponent
  ],
  templateUrl: './object-trigger-action.component.html',
  styleUrl: './object-trigger-action.component.css'
})
export class ObjectTriggerActionComponent implements OnChanges {
  /** Ação a exibir e editar. */
  @Input() action: AcaoEmEdicao = criarAcao();
  /** Webhooks cadastrados, para as opções do campo Webhook. */
  @Input() webhooks: Webhook[] = [];
  /** Controla se a ação pode ser editada. */
  @Input() enabled = true;

  /** Disparado a cada alteração, com a ação inteira. */
  @Output() actionChange = new EventEmitter<AcaoEmEdicao>();
  /** Disparado quando a ação passa de válida para inválida, ou o contrário. */
  @Output() validityChange = new EventEmitter<boolean>();

  protected form: AcaoForm = criarAcaoForm();
  /** Última ação emitida: quando volta pelo input, o formulário não é refeito (mantém o "tocado"). */
  private ultimaEmitida: AcaoEmEdicao | null = null;
  private ultimaValidade = true;
  private inscricao?: Subscription;

  protected readonly uid = `acao-${proximoId++}`;
  protected readonly tiposAcao = TIPOS_ACAO;
  protected readonly tagTipoAcao: Record<string, string> = TAG_TIPO_ACAO;
  protected readonly exibirErro = exibirErro;

  constructor() {
    this.montarFormulario();
    inject(DestroyRef).onDestroy(() => this.inscricao?.unsubscribe());
  }

  ngOnChanges(mudancas: SimpleChanges): void {
    if (mudancas['action'] && this.action !== this.ultimaEmitida) {
      this.montarFormulario();
    } else if (mudancas['enabled']) {
      this.aplicarHabilitado();
    }
  }

  /** "Chamar webhook": só nesse tipo há Valor, detalhes e corpo. */
  protected get chamaWebhook(): boolean {
    return this.form.controls.tipo.value === 'WEBHOOK';
  }

  protected get webhook(): Webhook | undefined {
    const id = this.form.controls.webhookId.value;
    return this.webhooks.find(w => w.id === id);
  }

  private montarFormulario(): void {
    this.inscricao?.unsubscribe();
    this.form = criarAcaoForm(this.action);
    this.aplicarHabilitado();
    this.ultimaValidade = this.form.valid;
    this.inscricao = this.form.valueChanges.subscribe(() => this.emitir());
  }

  /** Somente leitura trava tudo; em edição, o corpo só fica habilitado com webhook escolhido. */
  private aplicarHabilitado(): void {
    if (this.enabled) {
      this.form.enable({ emitEvent: false });
      sincronizarCorpoAcao(this.form, false);
    } else {
      this.form.disable({ emitEvent: false });
    }
  }

  private emitir(): void {
    if (!this.enabled) {
      return;
    }
    const acao: AcaoEmEdicao = { ...this.action, ...this.form.getRawValue() };
    this.ultimaEmitida = acao;
    this.actionChange.emit(acao);
    const valida = this.form.valid;
    if (valida !== this.ultimaValidade) {
      this.ultimaValidade = valida;
      this.validityChange.emit(valida);
    }
  }

  /** Ao trocar o tipo, o webhook e o corpo anteriores perdem o sentido e são limpos. */
  protected aoMudarTipo(): void {
    const { webhookId, corpo } = this.form.controls;
    webhookId.setValue(null, { emitEvent: false });
    corpo.reset('', { emitEvent: false });
    sincronizarCorpoAcao(this.form);
  }

  /** Webhook escolhido (`webhookSelected`): o corpo é substituído pelo modelo sugerido dele. */
  protected aoEscolherWebhook(webhook: Webhook): void {
    const { webhookId, corpo } = this.form.controls;
    webhookId.setValue(webhook.id, { emitEvent: false });
    corpo.setValue(webhook.corpoPadrao, { emitEvent: false });
    sincronizarCorpoAcao(this.form);
  }

  /** Webhook limpo (`cleared`): a ação volta ao estado Sem webhook, sem corpo. */
  protected aoLimparWebhook(): void {
    const { webhookId, corpo } = this.form.controls;
    webhookId.setValue(null, { emitEvent: false });
    corpo.reset('', { emitEvent: false });
    sincronizarCorpoAcao(this.form);
  }
}
