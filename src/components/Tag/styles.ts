import { Colors } from "@/styles";
import { Status } from "@/enum/Status";
import { StyleSheet } from "react-native";

export const dotStyle = StyleSheet.create({
  [Status.ENVIADO]: {
    color: Colors["info-base"],
  },
  [Status.RASCUNHO]: {
    color: Colors["gray-400"],
  },
  [Status.APROVADO]: {
    color: Colors["success-base"],
  },
  [Status.RECUSADO]: {
    color: Colors["danger-base"],
  },
});

export const labelStyle = StyleSheet.create({
  [Status.ENVIADO]: {
    color: Colors["info-dark"],
  },
  [Status.RASCUNHO]: {
    color: Colors["gray-500"],
  },
  [Status.APROVADO]: {
    color: Colors["success-dark"],
  },
  [Status.RECUSADO]: {
    color: Colors["danger-dark"],
  },
});

export const containerStyle = StyleSheet.create({
  [Status.ENVIADO]: {
    backgroundColor: Colors["info-light"],
  },
  [Status.RASCUNHO]: {
    backgroundColor: Colors["gray-300"],
  },
  [Status.APROVADO]: {
    backgroundColor: Colors["success-light"],
  },
  [Status.RECUSADO]: {
    backgroundColor: Colors["danger-light"],
  },
});
