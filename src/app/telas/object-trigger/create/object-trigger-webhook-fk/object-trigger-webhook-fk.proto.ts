import { ajustar } from '../../../../prototipador/teste/ajustar';
import { deWebhookDTO } from '../../object-trigger.conversao';
import { WEBHOOKS_MOCK } from '../../object-trigger.mock';
import { ObjectTriggerWebhookFkComponent } from './object-trigger-webhook-fk.component';

/** Mocks da API no modelo da tela. */
const webhooks = () => WEBHOOKS_MOCK.map(deWebhookDTO);

function campo(selectedWebhookId: string | undefined, enabled = true) {
  return { webhooks: webhooks(), selectedWebhookId, enabled };
}

export default ajustar(ObjectTriggerWebhookFkComponent, {
  estados: {
    'Vazio': { descricao: 'Placeholder "Selecione o webhook".', inputs: () => campo(undefined) },
    'Selecionado': { descricao: 'Mostra o nome do webhook, com o X para limpar.', inputs: () => campo('1') },
    'Somente leitura': { descricao: 'enabled = false: desabilitado, sem a seta.', inputs: () => campo('1', false) },
    'Sem webhooks cadastrados': {
      descricao: 'A lista mostra "Nenhum resultado encontrado".',
      inputs: () => ({ webhooks: [], selectedWebhookId: undefined, enabled: true })
    }
  }
});
