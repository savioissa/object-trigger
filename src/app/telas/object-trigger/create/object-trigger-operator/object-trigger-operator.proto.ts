import { ajustar } from '../../../../prototipador/teste/ajustar';
import { ObjectTriggerOperatorComponent } from './object-trigger-operator.component';

export default ajustar(ObjectTriggerOperatorComponent, {
  estados: {
    'Vazio': { descricao: 'Placeholder "Selecione" (condição sem categoria).', inputs: () => ({ selectedOperator: undefined }) },
    'Selecionado': { descricao: 'Mostra o operador escolhido.', inputs: () => ({ selectedOperator: 'IGUAL' }) },
    'Somente leitura': { descricao: 'enabled = false: desabilitado, sem a seta.', inputs: () => ({ selectedOperator: 'IGUAL', enabled: false }) }
  }
});
