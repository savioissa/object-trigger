import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { DropdownModule } from 'primeng/dropdown';

import { OPERADORES, Operador, TAG_OPERADOR } from '../../object-trigger.model';

/**
 * Select do Operador de uma condição: as 12 opções do enum ObjectTriggerConditionOperator, na
 * ordem do enum. Avisa a escolha (`operatorSelected`); não tem como limpar.
 */
@Component({
  selector: 'app-object-trigger-operator',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Default,
  imports: [FormsModule, TranslateModule, DropdownModule],
  templateUrl: './object-trigger-operator.component.html',
  styleUrl: './object-trigger-operator.component.css'
})
export class ObjectTriggerOperatorComponent {
  /** Operador escolhido; sem valor, o select mostra o placeholder. */
  @Input() selectedOperator: Operador | undefined;
  /** Controla se o operador pode ser trocado. */
  @Input() enabled = true;

  /** O operador escolhido mudou. */
  @Output() operatorSelected = new EventEmitter<Operador>();

  protected readonly operadores: Operador[] = [...OPERADORES];
  protected readonly tagOperador: Record<string, string> = TAG_OPERADOR;
}
