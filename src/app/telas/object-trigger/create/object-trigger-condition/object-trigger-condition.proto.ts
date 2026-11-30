import { ajustar } from '../../../../prototipador/teste/ajustar';
import { CondicaoEmEdicao, criarCondicao } from '../../object-trigger-form.factory';
import { deCamposDTO } from '../../object-trigger.conversao';
import { OBJECT_TRIGGER_FIELDS_MOCK } from '../../object-trigger.mock';
import { ObjectTriggerConditionComponent } from './object-trigger-condition.component';

/** Mocks da API no modelo da tela. */
const categorias = () => deCamposDTO(OBJECT_TRIGGER_FIELDS_MOCK);

/** Cada estado recebe uma condição nova. */
function condicao(valores: Partial<CondicaoEmEdicao> = {}, enabled = true) {
  return { objectTriggerFields: categorias(), condition: criarCondicao(valores), enabled };
}

/* O estado "Campo obrigatório vazio" aparece ao sair de um campo vazio: escolha "Com categoria",
   apague o Valor e clique fora. */
export default ajustar(ObjectTriggerConditionComponent, {
  estados: {
    'Sem categoria': {
      descricao: 'Condição recém-adicionada: Operador e Valor desabilitados.',
      inputs: () => condicao()
    },
    'Com categoria': {
      descricao: 'Categoria escolhida e operador que usa valor.',
      inputs: () => condicao({ categoriaId: '1', operador: 'IGUAL', valor: '7' })
    },
    'Operador sem valor': {
      descricao: 'Operador Presente: Valor vazio, desabilitado e "Não se aplica a este operador".',
      inputs: () => condicao({ categoriaId: '1', operador: 'PRESENTE' })
    },
    'Operador de intervalo': {
      descricao: 'Operador Entre: o Valor vira dois campos, "De" e "Até".',
      inputs: () => condicao({ categoriaId: '1', operador: 'ENTRE', valor: '2' })
    },
    'Somente leitura': {
      descricao: 'enabled = false: todos os campos desabilitados.',
      inputs: () => condicao({ categoriaId: '1', operador: 'IGUAL', valor: '7' }, false)
    }
  }
});
