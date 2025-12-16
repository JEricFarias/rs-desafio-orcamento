import { Service } from "./Service";
import { Status } from "../enum/Status";

export type Budget = {
  id?: string; // identificador único do orçamento.
  client: string; // nome do cliente.
  title: string; //Título do serviço.
  items?: Service[]; //uma lista de itens o tipo está abaixo.
  discountPct: number; // Valor do desconto, opcional, caso haja.
  status: Status;
  createdAt?: Date; //Data de criação,
  updatedAt?: Date; //Data quando foi atualizado pela última vez
};

export const initialBudget = {
  id: "",
  title: "",
  client: "",
  discountPct: 0,
  status: Status.RASCUNHO,
  items: [],
  createdAt: new Date(),
  updatedAt: new Date(),
} satisfies Budget;
