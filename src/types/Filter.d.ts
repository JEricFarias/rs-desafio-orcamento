import { Order } from "@/enum/Order";
import { Status } from "@/enum/Status";

export type Filter = {
  status: Status[];
  sortBy: Order;
};
