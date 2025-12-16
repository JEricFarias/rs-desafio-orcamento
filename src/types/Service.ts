export type Service = {
  id: string;
  title: string;
  description: string; // Descrição do serviço,
  qty: number; //Quantidade de vezes que o serviço foi realizado.
  price: number; //Preço do serviço
};

export const serviceDefault = {
  id: "",
  title: "",
  description: "",
  qty: 1,
  price: 0,
} satisfies Service;
