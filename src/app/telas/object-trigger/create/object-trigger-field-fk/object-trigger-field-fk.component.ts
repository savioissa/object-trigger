import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { DropdownModule } from 'primeng/dropdown';

import { CategoriaCondicao } from '../../object-trigger.model';

/** Item do select: a categoria e o texto exibido, "Grupo -> Categoria". */
interface OpcaoCategoria {
  categoria: CategoriaCondicao;
  rotulo: string;
}

/**
 * Seleção de categoria (campo do gatilho) por chave estrangeira: um select com uma linha por
 * categoria, em ordem alfabética do texto "Grupo -> Categoria". Avisa a escolha (`fieldSelected`)
 * e a limpeza (`cleared`).
 */
@Component({
  selector: 'app-object-trigger-field-fk',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Default,
  imports: [FormsModule, TranslateModule, DropdownModule],
  templateUrl: './object-trigger-field-fk.component.html',
  styleUrl: './object-trigger-field-fk.component.css'
})
export class ObjectTriggerFieldFkComponent {
  /** Categorias que preenchem o select. */
  @Input()
  set objectTriggerFields(categorias: CategoriaCondicao[]) {
    this.opcoes = categorias
      .map(categoria => ({ categoria, rotulo: `${categoria.grupo} -> ${categoria.label}` }))
      .sort((a, b) => a.rotulo.localeCompare(b.rotulo, 'pt'));
  }
  /** Id da categoria escolhida; sem valor, o select mostra o placeholder. */
  @Input() selectedFieldId: string | undefined;
  /** Controla se a categoria escolhida pode ser trocada. */
  @Input() enabled = true;

  /** A categoria escolhida mudou. */
  @Output() fieldSelected = new EventEmitter<CategoriaCondicao>();
  /** O select foi limpo. */
  @Output() cleared = new EventEmitter<void>();

  protected opcoes: OpcaoCategoria[] = [];

  protected get selecionada(): OpcaoCategoria | null {
    return this.opcoes.find(o => o.categoria.id === this.selectedFieldId) ?? null;
  }

  protected aoMudar(opcao: OpcaoCategoria | null): void {
    if (opcao) {
      this.fieldSelected.emit(opcao.categoria);
    } else {
      this.cleared.emit();
    }
  }
}
