import { SafeAreaProvider } from "react-native-safe-area-context";

import { SafeArea } from "@/components/SafeArea";
import Routes from "@/routes";

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeArea>
        <Routes />
      </SafeArea>
    </SafeAreaProvider>
  );
}
