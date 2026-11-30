import { AbstractControl, FormControl, FormGroup, ValidationErrors, ValidatorFn } from '@angular/forms';

import {
  Condicao,
  ObjectTrigger,
  Operador,
  StatusObjectTrigger,
  TipoAcao,
  ValorCondicao,
  operadorExigeValor,
  operadorUsaIntervalo
} from './object-trigger.model';

/* Formulário reativo do gatilho: criação dos grupos, validações e conversão para o payload.
   Fica fora dos componentes porque o form, o bloco de condições e a ação o compartilham. */

/** Valor do campo Valor no formulário: o calendário trabalha com `Date`. */
export type ValorCondicaoForm = ValorCondicao | Date;

/** Condição como a tela a edita: pode estar sem categoria e sem operador. */
export interface CondicaoEmEdicao {
  /* Sem tipo (AND/OR): ele vem do bloco do form em que a condição está (`todas` ou `qualquer`). */
  categoriaId: string | null;
  operador: Operador | null;
  valor: ValorCondicaoForm | null;
  /** Fim do intervalo, só em "Entre" e "Entre ou igual". */
  valorFim: ValorCondicaoForm | null;
}

/** Uma lista do formulário do gatilho (condições de um bloco ou ações), inteira, vinda do componente. */
export type ListaControle<T> = FormControl<T[]>;

/** Condições de um bloco no formulário do gatilho: a lista inteira, vinda de `conditionsChange`. */
export type BlocoCondicoesControle = ListaControle<CondicaoEmEdicao>;

/** Ação como a tela a edita: pode estar sem webhook. */
export interface AcaoEmEdicao {
  tipo: TipoAcao;
  webhookId: string | null;
  corpo: string;
}

/** Ações no formulário do gatilho: a lista inteira, vinda de `actionsChange`. */
export type AcoesControle = ListaControle<AcaoEmEdicao>;

/** Formulário interno de `app-object-trigger-condition`: um controle por campo da condição. */
export type CondicaoForm = FormGroup<{
  categoriaId: FormControl<string | null>;
  operador: FormControl<Operador | null>;
  valor: FormControl<ValorCondicaoForm | null>;
  /** Fim do intervalo, só em "Entre" e "Entre ou igual". */
  valorFim: FormControl<ValorCondicaoForm | null>;
}>;

/** Formulário interno de `app-object-trigger-action`: um controle por campo da ação. */
export type AcaoForm = FormGroup<{
  tipo: FormControl<TipoAcao>;
  webhookId: FormControl<string | null>;
  corpo: FormControl<string>;
}>;

export type ObjectTriggerForm = FormGroup<{
  descricao: FormControl<string>;
  status: FormControl<StatusObjectTrigger>;
  observacoes: FormControl<string>;
  todas: BlocoCondicoesControle;
  qualquer: BlocoCondicoesControle;
  acoes: AcoesControle;
}>;

/** Obrigatório; texto só com espaços não vale. */
export const obrigatorio: ValidatorFn = (controle: AbstractControl): ValidationErrors | null => {
  const valor = controle.value;
  const vazio = valor == null || (typeof valor === 'string' && valor.trim() === '');
  return vazio ? { required: true } : null;
};

/** Obrigatório e JSON válido. */
export const jsonValido: ValidatorFn = (controle: AbstractControl): ValidationErrors | null => {
  const erroObrigatorio = obrigatorio(controle);
  if (erroObrigatorio) {
    return erroObrigatorio;
  }
  try {
    JSON.parse(controle.value);
    return null;
  } catch {
    return { json: true };
  }
};

/** Erro só aparece em campo habilitado, inválido e que o usuário já tocou. */
export function exibirErro(controle: AbstractControl): boolean {
  return controle.enabled && controle.invalid && controle.touched;
}

/**
 * Validade informada por cada lista (saída `validityChange` do bloco de condições ou do grupo de
 * ações), por controle. A lista começa válida: sem registro, o controle é válido.
 */
const validadeInformada = new WeakMap<AbstractControl, boolean>();

const validarLista: ValidatorFn = (controle: AbstractControl): ValidationErrors | null =>
  validadeInformada.get(controle) === false ? { lista: true } : null;

/** Guarda a validade vinda de `validityChange` da lista e reavalia o controle. */
export function informarValidadeLista<T>(controle: ListaControle<T>, valida: boolean): void {
  validadeInformada.set(controle, valida);
  controle.updateValueAndValidity();
}

/** Lista trocada de fora (gatilho carregado ou descartado): ela volta a começar válida. */
function substituirLista<T>(controle: ListaControle<T>, itens: T[]): void {
  validadeInformada.delete(controle);
  controle.setValue(itens);
}

/** Ação do grupo; sem valores, a ação nova: tipo "Chamar webhook", sem webhook e sem corpo. */
export function criarAcao(acao?: Partial<AcaoEmEdicao>): AcaoEmEdicao {
  return { tipo: acao?.tipo ?? 'WEBHOOK', webhookId: acao?.webhookId ?? null, corpo: acao?.corpo ?? '' };
}

/** Condição de um bloco; sem valores, a condição nova: categoria, operador e valores vazios. */
export function criarCondicao(condicao?: Partial<CondicaoEmEdicao>): CondicaoEmEdicao {
  return {
    categoriaId: condicao?.categoriaId ?? null,
    operador: condicao?.operador ?? null,
    valor: condicao?.valor ?? null,
    valorFim: condicao?.valorFim ?? null
  };
}

/** Formulário interno da condição: sem categoria, Operador e Valor ficam desabilitados. */
export function criarCondicaoForm(condicao?: Partial<CondicaoEmEdicao>): CondicaoForm {
  const form: CondicaoForm = new FormGroup({
    categoriaId: new FormControl<string | null>(condicao?.categoriaId ?? null),
    operador: new FormControl<Operador | null>(condicao?.operador ?? null, obrigatorio),
    valor: new FormControl<ValorCondicaoForm | null>(condicao?.valor ?? null, obrigatorio),
    valorFim: new FormControl<ValorCondicaoForm | null>(condicao?.valorFim ?? null, obrigatorio)
  });
  sincronizarCamposCondicao(form, false);
  return form;
}

/**
 * Habilita ou desabilita Operador e Valor conforme a linha:
 * sem categoria, os dois ficam desabilitados; com operador que não usa valor, o Valor é limpo e desabilitado.
 * O fim do intervalo só fica habilitado com "Entre" ou "Entre ou igual"; nos demais, é limpo.
 */
export function sincronizarCamposCondicao(condicao: CondicaoForm, emitEvent = true): void {
  const { categoriaId, operador, valor, valorFim } = condicao.controls;
  if (categoriaId.value == null) {
    operador.disable({ emitEvent: false });
    valor.disable({ emitEvent: false });
    valorFim.disable({ emitEvent: false });
  } else {
    operador.enable({ emitEvent: false });
    if (operadorExigeValor(operador.value)) {
      valor.enable({ emitEvent: false });
    } else {
      valor.reset(null, { emitEvent: false });
      valor.disable({ emitEvent: false });
    }
    if (operadorUsaIntervalo(operador.value)) {
      valorFim.enable({ emitEvent: false });
    } else {
      valorFim.reset(null, { emitEvent: false });
      valorFim.disable({ emitEvent: false });
    }
  }
  condicao.updateValueAndValidity({ emitEvent });
}

/** Formulário interno da ação; o corpo só vale (e só valida) com webhook escolhido. */
export function criarAcaoForm(acao?: Partial<AcaoEmEdicao>): AcaoForm {
  const form: AcaoForm = new FormGroup({
    tipo: new FormControl<TipoAcao>(acao?.tipo ?? 'WEBHOOK', { nonNullable: true }),
    webhookId: new FormControl<string | null>(acao?.webhookId ?? null),
    corpo: new FormControl<string>(acao?.corpo ?? '', { nonNullable: true, validators: jsonValido })
  });
  sincronizarCorpoAcao(form, false);
  return form;
}

/** O corpo só fica habilitado (e só valida) em "Chamar webhook", com um webhook escolhido. */
export function sincronizarCorpoAcao(acao: AcaoForm, emitEvent = true): void {
  if (acao.controls.tipo.value !== 'WEBHOOK' || acao.controls.webhookId.value == null) {
    acao.controls.corpo.disable({ emitEvent: false });
  } else {
    acao.controls.corpo.enable({ emitEvent: false });
  }
  acao.updateValueAndValidity({ emitEvent });
}

export function criarObjectTriggerForm(): ObjectTriggerForm {
  return new FormGroup({
    descricao: new FormControl<string>('', { nonNullable: true, validators: obrigatorio }),
    status: new FormControl<StatusObjectTrigger>('EM_EDICAO', { nonNullable: true }),
    observacoes: new FormControl<string>('', { nonNullable: true }),
    todas: new FormControl<CondicaoEmEdicao[]>([], { nonNullable: true, validators: validarLista }),
    qualquer: new FormControl<CondicaoEmEdicao[]>([], { nonNullable: true, validators: validarLista }),
    acoes: new FormControl<AcaoEmEdicao[]>([], { nonNullable: true, validators: validarLista })
  });
}

/** Linhas com categoria, nos dois blocos. */
export function contarCondicoesComCategoria(form: ObjectTriggerForm): number {
  return [...form.controls.todas.value, ...form.controls.qualquer.value].filter(c => c.categoriaId != null).length;
}

/** "Criar" habilitado: descrição preenchida, ao menos uma condição com categoria e nenhum campo habilitado inválido. */
export function podeCriar(form: ObjectTriggerForm): boolean {
  return form.valid && contarCondicoesComCategoria(form) > 0;
}

/** Data do calendário no formato do payload: "AAAA-MM-DD". */
function formatarData(data: Date): string {
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  return `${data.getFullYear()}-${mes}-${dia}`;
}

/** Valor do formulário no formato do payload: data como "AAAA-MM-DD" e texto sem espaços nas pontas. */
function paraValor(bruto: ValorCondicaoForm | null): ValorCondicao | null {
  if (bruto == null) {
    return null;
  }
  return bruto instanceof Date ? formatarData(bruto) : typeof bruto === 'string' ? bruto.trim() : bruto;
}

/** Condições de um bloco no payload: as sem categoria são descartadas aqui, ao salvar, e não no bloco. */
function paraCondicoes(bloco: BlocoCondicoesControle): Condicao[] {
  return bloco.value
    .filter(c => c.categoriaId != null)
    .map(c => {
      const operador = c.operador as Operador;
      const valor = operadorExigeValor(operador) ? paraValor(c.valor) : null;
      const valorFim = operadorUsaIntervalo(operador) ? paraValor(c.valorFim) : null;
      return { categoriaId: c.categoriaId as string, operador, valor, valorFim };
    });
}

/** Payload: textos sem espaços nas pontas; linhas sem categoria e ações sem webhook são descartadas. */
export function paraObjectTrigger(form: ObjectTriggerForm): ObjectTrigger {
  const { descricao, status, observacoes, todas, qualquer, acoes } = form.controls;
  const notas = observacoes.value.trim();
  return {
    descricao: descricao.value.trim(),
    status: status.value,
    observacoes: notas === '' ? null : notas,
    condicoes: { todas: paraCondicoes(todas), qualquer: paraCondicoes(qualquer) },
    // As ações "Chamar webhook" sem webhook são descartadas aqui, ao salvar, e não no grupo de ações
    acoes: acoes.value
      // "Encerrar evento" é sempre salva; "Chamar webhook", só com webhook
      .filter(a => a.tipo === 'ENCERRAR_EVENTO' || a.webhookId != null)
      .map(a =>
        a.tipo === 'ENCERRAR_EVENTO'
          ? { tipo: a.tipo, webhookId: null, corpo: '' }
          : { tipo: a.tipo, webhookId: a.webhookId, corpo: a.corpo }
      )
  };
}

/** Preenche o formulário com um gatilho salvo (página do gatilho). */
export function preencherObjectTriggerForm(form: ObjectTriggerForm, gatilho: ObjectTrigger): void {
  const { descricao, status, observacoes, todas, qualquer, acoes } = form.controls;
  descricao.setValue(gatilho.descricao);
  status.setValue(gatilho.status);
  observacoes.setValue(gatilho.observacoes ?? '');
  // Cada bloco recebe só as condições do seu tipo, na ordem em que foram salvas
  substituirLista(todas, gatilho.condicoes.todas.map(c => criarCondicao(c)));
  substituirLista(qualquer, gatilho.condicoes.qualquer.map(c => criarCondicao(c)));
  substituirLista(acoes, gatilho.acoes.map(a => criarAcao(a)));
  form.markAsPristine();
  form.markAsUntouched();
}

/**
 * Trava ou libera todos os campos (modo somente leitura da página do gatilho).
 * Os blocos de condições e o grupo de ações recebem `enabled` e repassam a cada item, que
 * ajusta os próprios campos (Operador e Valor; corpo da requisição).
 */
export function definirSomenteLeitura(form: ObjectTriggerForm, somenteLeitura: boolean): void {
  if (somenteLeitura) {
    form.disable({ emitEvent: false });
    return;
  }
  form.enable({ emitEvent: false });
  form.updateValueAndValidity({ emitEvent: false });
}

/** Retrato do que seria salvo; serve para saber se o usuário alterou algo em relação ao gatilho salvo. */
export function retratoObjectTrigger(form: ObjectTriggerForm): string {
  return JSON.stringify(paraObjectTrigger(form));
}
