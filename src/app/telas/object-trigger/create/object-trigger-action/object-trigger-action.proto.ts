import { ajustar } from '../../../../prototipador/teste/ajustar';
import { AcaoEmEdicao, criarAcao } from '../../object-trigger-form.factory';
import { deWebhookDTO } from '../../object-trigger.conversao';
import { WEBHOOKS_MOCK } from '../../object-trigger.mock';
import { ObjectTriggerActionComponent } from './object-trigger-action.component';

/** Mocks da API no modelo da tela. */
const webhooks = () => WEBHOOKS_MOCK.map(deWebhookDTO);

/** Cada estado recebe uma ação nova. */
function acao(valores: Partial<AcaoEmEdicao> = {}, enabled = true) {
  return { action: criarAcao(valores), webhooks: webhooks(), enabled };
}

/* Os estados "Corpo vazio" e "JSON inválido" aparecem ao sair do corpo com erro: escolha
   "Com webhook", apague o corpo (ou deixe uma vírgula sobrando) e clique fora. */
export default ajustar(ObjectTriggerActionComponent, {
  estados: {
    'Sem webhook': {
      descricao: 'Só Tipo e Valor, com o placeholder "Selecione o webhook".',
      inputs: () => acao()
    },
    'Com webhook': {
      descricao: 'Bloco de detalhes com URL, descrição, método e o corpo modelo.',
      inputs: () => acao({ webhookId: '1', corpo: webhooks()[0].corpoPadrao })
    },
    'Método PUT': {
      inputs: () => acao({ webhookId: '3', corpo: webhooks()[2].corpoPadrao })
    },
    'Somente leitura': {
      descricao: 'enabled = false: campos desabilitados.',
      inputs: () => acao({ webhookId: '1', corpo: webhooks()[0].corpoPadrao }, false)
    },
    'Encerrar evento': {
      descricao: 'Tipo "Encerrar evento": só o campo Tipo, sem Valor, detalhes nem corpo.',
      inputs: () => acao({ tipo: 'ENCERRAR_EVENTO' })
    },
    'Sem webhooks cadastrados': {
      descricao: 'A lista mostra "Nenhum resultado encontrado".',
      inputs: () => ({ action: criarAcao(), webhooks: [], enabled: true })
    }
  }
});
