import { ajustar } from '../../../../prototipador/teste/ajustar';
import { CondicaoEmEdicao, criarCondicao } from '../../object-trigger-form.factory';
import { deCamposDTO } from '../../object-trigger.conversao';
import { OBJECT_TRIGGER_FIELDS_MOCK } from '../../object-trigger.mock';
import { ObjectTriggerConditionGroupComponent } from './object-trigger-condition-group.component';

/** Mocks da API no modelo da tela. */
const categorias = () => deCamposDTO(OBJECT_TRIGGER_FIELDS_MOCK);

/** Bloco com as condições informadas; cada estado recebe uma lista nova. O título e o tipo são do form. */
function bloco(enabled: boolean, ...conditions: CondicaoEmEdicao[]) {
  return { conditions, objectTriggerFields: categorias(), enabled };
}

/* Os estados de uma condição sozinha (sem categoria, intervalo...) ficam em
   object-trigger-condition.proto.ts. */
export default ajustar(ObjectTriggerConditionGroupComponent, {
  estados: {
    'Sem condições': { descricao: 'Só o botão "Adicionar condição".', inputs: () => bloco(true) },
    'Várias condições': {
      inputs: () =>
        bloco(
          true,
          criarCondicao({ categoriaId: '1', operador: 'IGUAL', valor: '7' }),
          criarCondicao({ categoriaId: '1', operador: 'AUSENTE' }),
          criarCondicao()
        )
    },
    'Somente leitura': {
      descricao: 'enabled = false: sem lixeira e sem "Adicionar condição"; campos desabilitados.',
      inputs: () => bloco(false, criarCondicao({ categoriaId: '1', operador: 'IGUAL', valor: '7' }))
    },
    'Somente leitura, sem condições': {
      descricao: 'Mostra "Nenhuma condição".',
      inputs: () => bloco(false)
    }
  }
});
