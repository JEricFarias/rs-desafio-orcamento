import { printToFileAsync, selectPrinterAsync } from "expo-print";
import { shareAsync } from "expo-sharing";
import { Budget } from "@/types/Budget";
import { calcValues } from "@/helpers/calcValues";

const getBudgetHtml = (budget: Budget) => {
  const { subtotal, discount, total } = calcValues(budget);

  return `
    <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no" />
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #333; padding-bottom: 10px; }
        .info-section { margin-bottom: 20px; }
        .info-row { display: flex; justify-content: space-between; margin-bottom: 8px; }
        .label { font-weight: bold; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
        th { background-color: #f5f5f5; font-weight: bold; }
        .total { display: flex; flex-direction: column; justify-content: flex-end; font-size: 18px; font-weight: bold; margin-top: 20px; }
        .total div:first-child {text-decoration-line: line-through; color: red;}
        .total div:last-child {color: green;}
        .footer { margin-top: 30px; text-align: center; font-size: 12px; color: #666; } 
      </style>
    </head>
    <body>
      <div class="header">
        <h1>ORÇAMENTO DE SERVIÇO</h1>
        <p>Número: ${budget.id || "N/A"}</p>
      </div>
      
      <div class="info-section">
        <div class="info-row">
          <div><span class="label">Serviço:</span> ${
            budget.title || "N/A"
          }</div>
          <div><span class="label">Cliente:</span> ${
            budget.client || "N/A"
          }</div>
          <div><span class="label">Data:</span> ${
            budget?.createdAt
              ? new Date(budget.createdAt).toLocaleDateString("pt-BR")
              : "-"
          }</div>
        </div>
        <div class="info-row">
          <div><span class="label">Descrição:</span> ${
            budget.status || "N/A"
          }</div>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Descrição do Serviço</th>
            <th>Quantidade</th>
            <th>Valor Unitário</th>
            <th>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          ${
            budget.items
              ?.map(
                (item) => `
            <tr>
              <td>${item.description || ""}</td>
              <td>${item.qty || 1}</td>
              <td>R$ ${(item.price || 0).toFixed(2)}</td>
              <td>R$ ${((item.qty || 1) * (item.price || 0)).toFixed(2)}</td>
            </tr>
          `
              )
              .join("") || ""
          }
        </tbody>
      </table>

      <div class="total">
        <div>Parcial: R$ ${(subtotal || 0).toFixed(2)}</div>
        <div>Desconto: R$ ${(discount || 0).toFixed(2)} (${
    budget.discountPct
  }%)</div>
        <div>Total: R$ ${(total || 0).toFixed(2)}</div>
      </div>
    </body>
    </html>
    `;
};

export function useSaveScreenshot() {
  return async (budget: Budget) => {
    try {
      const html = getBudgetHtml(budget);
      const { uri } = await printToFileAsync({ html });
      await shareAsync(uri, { UTI: ".pdf", mimeType: "application/pdf" });
      console.log("PDF saved and shared:", uri);
    } catch (error) {
      console.error("Error saving PDF:", error);
    }
  };
}
