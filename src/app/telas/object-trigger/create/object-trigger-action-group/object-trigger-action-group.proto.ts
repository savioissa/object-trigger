import { ajustar } from '../../../../prototipador/teste/ajustar';
import { AcaoEmEdicao, criarAcao } from '../../object-trigger-form.factory';
import { deWebhookDTO } from '../../object-trigger.conversao';
import { WEBHOOKS_MOCK } from '../../object-trigger.mock';
import { ObjectTriggerActionGroupComponent } from './object-trigger-action-group.component';

/** Mocks da API no modelo da tela. */
const webhooks = () => WEBHOOKS_MOCK.map(deWebhookDTO);

/** Grupo com as ações informadas; cada estado recebe uma lista nova. */
function lista(enabled: boolean, ...actions: AcaoEmEdicao[]) {
  return { actions, webhooks: webhooks(), enabled };
}

/* Os estados de uma ação sozinha (sem webhook, somente leitura...) ficam em
   object-trigger-action.proto.ts. */
export default ajustar(ObjectTriggerActionGroupComponent, {
  estados: {
    'Sem ações': { descricao: 'Só o botão "Adicionar ação".', inputs: () => lista(true) },
    'Várias ações': {
      inputs: () =>
        lista(
          true,
          criarAcao({ webhookId: '1', corpo: webhooks()[0].corpoPadrao }),
          criarAcao({ webhookId: '3', corpo: webhooks()[2].corpoPadrao }),
          criarAcao()
        )
    },
    'Somente leitura': {
      descricao: 'enabled = false: sem lixeira e sem "Adicionar ação"; campos desabilitados.',
      inputs: () => lista(false, criarAcao({ webhookId: '1', corpo: webhooks()[0].corpoPadrao }))
    },
    'Somente leitura, sem ações': { descricao: 'Mostra "Nenhuma ação".', inputs: () => lista(false) }
  }
});
