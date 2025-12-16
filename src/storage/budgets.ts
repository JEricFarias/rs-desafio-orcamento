import AsyncStorage from "@react-native-async-storage/async-storage";
import { v7 as uuidv7 } from "uuid";
import { Budget } from "@/types/Budget";
import { reviver } from "@/helpers/reviver";

export const defaultBudgets = Array<Budget>();

const BUDGETS_STORE_KEY = "@orcamento:budgets";

async function get(): Promise<Budget[]> {
  try {
    const storage = await AsyncStorage.getItem(BUDGETS_STORE_KEY);
    return storage
      ? (JSON.parse(storage, reviver) as Budget[])
      : defaultBudgets;
  } catch (error) {
    throw new Error("GET_BUDGETS: Não foi possível acessar os budgets.");
  }
}

async function getById(id: string): Promise<Budget | undefined> {
  try {
    const store = await get();
    if (!store || store.length === 0) return undefined;

    return store.find((budget) => budget.id === id);
  } catch (error) {
    throw new Error("GET_BUDGET_BY_ID: Não foi possível acessar o budget.");
  }
}

async function add(budget: Budget): Promise<void> {
  try {
    const storage = await get();
    budget.id = !budget.id || budget.id.length === 0 ? uuidv7() : budget.id;
    budget.createdAt = budget.createdAt ?? new Date();
    budget.updatedAt = budget.createdAt;

    const updatedBudgets = [...storage, budget];
    await AsyncStorage.setItem(
      BUDGETS_STORE_KEY,
      JSON.stringify(updatedBudgets)
    );
  } catch (error) {
    throw new Error("ADD_NEW_BUDGET: erro ao adicionar um novo");
  }
}

async function update(budget: Budget) {
  const { id, title } = budget;

  if (id) {
    try {
      const storage = await get();
      const index = storage.findIndex((b) => b.id === id);
      storage[index] = { ...budget, updatedAt: new Date() } satisfies Budget;
      return await AsyncStorage.setItem(
        BUDGETS_STORE_KEY,
        JSON.stringify(storage)
      );
    } catch (error) {
      throw new Error(
        `UPDATE_BUDGETS: Não foi possível atualizar o orçamento ${id}: ${title}`
      );
    }
  } else {
    add(budget);
  }
}

async function remove(budget: Budget) {
  const { id } = budget;
  try {
    const storage = await get();

    const filteredBudgets = storage.filter((b) => b.id !== id);
    await AsyncStorage.setItem(
      BUDGETS_STORE_KEY,
      JSON.stringify(filteredBudgets)
    );
  } catch (error) {
    throw new Error(`REMOVE_BUDGET: erro ao remover o budger ${id}`);
  }
}

export const budgetsStorage = {
  get,
  getById,
  add,
  update,
  remove,
};
