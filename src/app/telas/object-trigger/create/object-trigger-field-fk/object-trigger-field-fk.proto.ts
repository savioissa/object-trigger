import { ajustar } from '../../../../prototipador/teste/ajustar';
import { deCamposDTO } from '../../object-trigger.conversao';
import { OBJECT_TRIGGER_FIELDS_MOCK } from '../../object-trigger.mock';
import { ObjectTriggerFieldFkComponent } from './object-trigger-field-fk.component';

/** Mocks da API no modelo da tela. */
const categorias = () => deCamposDTO(OBJECT_TRIGGER_FIELDS_MOCK);

function campo(selectedFieldId: string | undefined, enabled = true) {
  return { objectTriggerFields: categorias(), selectedFieldId, enabled };
}

export default ajustar(ObjectTriggerFieldFkComponent, {
  estados: {
    'Vazio': { descricao: 'Placeholder "Buscar categoria".', inputs: () => campo(undefined) },
    'Selecionada': { descricao: 'Mostra "Grupo -> Categoria", com o X para limpar.', inputs: () => campo('1') },
    'Somente leitura': { descricao: 'enabled = false: desabilitado, sem a seta.', inputs: () => campo('1', false) }
  }
});
