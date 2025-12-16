import AsyncStorage from "@react-native-async-storage/async-storage";

import { Filter } from "@/types/Filter";
import { Order } from "@/enum/Order";

const FILTER_STORAGE_KEY = "@orcamento:filter";

export const defaultFilter: Filter = {
  status: [],
  sortBy: Order.MAIS_RECENTE,
};

async function get(): Promise<Filter> {
  try {
    const storage = await AsyncStorage.getItem(FILTER_STORAGE_KEY);
    return storage ? JSON.parse(storage) : defaultFilter;
  } catch (error) {
    throw new Error("GET_FILTER: erro ao obter valores de filtro.");
  }
}

async function set(filter: Filter): Promise<void> {
  try {
    await AsyncStorage.setItem(FILTER_STORAGE_KEY, JSON.stringify(filter));
  } catch (error) {
    throw new Error("SET_FILTER: erro ao salvar novo valor de filter.");
  }
}

export const filtersStorage = {
  get,
  set,
};
