const fields = {
  dealName: document.getElementById("dealName"),
  quantity: document.getElementById("quantity"),
  unitPrice: document.getElementById("unitPrice"),
  discount: document.getElementById("discount"),
  costPercent: document.getElementById("costPercent"),
  commission: document.getElementById("commission"),
  tax: document.getElementById("tax")
};

const output = {
  resultDealName: document.getElementById("resultDealName"),
  grossValue: document.getElementById("grossValue"),
  discountAmount: document.getElementById("discountAmount"),
  netRevenue: document.getElementById("netRevenue"),
  estimatedCost: document.getElementById("estimatedCost"),
  grossProfit: document.getElementById("grossProfit"),
  profitMargin: document.getElementById("profitMargin"),
  commissionPayable: document.getElementById("commissionPayable"),
  taxAmount: document.getElementById("taxAmount"),
  finalPayable: document.getElementById("finalPayable"),
  dealAdvice: document.getElementById("dealAdvice")
};

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD"
});

function getNumber(input) {
  return Number(input.value) || 0;
}

function calculateDeal() {
  const dealName = fields.dealName.value.trim() || "Untitled Deal";
  const quantity = getNumber(fields.quantity);
  const unitPrice = getNumber(fields.unitPrice);
  const discountPercent = getNumber(fields.discount);
  const costPercent = getNumber(fields.costPercent);
  const commissionPercent = getNumber(fields.commission);
  const taxPercent = getNumber(fields.tax);

  const grossValue = quantity * unitPrice;
  const discountAmount = grossValue * (discountPercent / 100);
  const netRevenue = grossValue - discountAmount;
  const estimatedCost = netRevenue * (costPercent / 100);
  const grossProfit = netRevenue - estimatedCost;
  const profitMargin = netRevenue > 0 ? (grossProfit / netRevenue) * 100 : 0;
  const commissionPayable = netRevenue * (commissionPercent / 100);
  const taxAmount = netRevenue * (taxPercent / 100);
  const finalPayable = netRevenue + taxAmount;

  output.resultDealName.textContent = dealName;
  output.grossValue.textContent = currency.format(grossValue);
  output.discountAmount.textContent = currency.format(discountAmount);
  output.netRevenue.textContent = currency.format(netRevenue);
  output.estimatedCost.textContent = currency.format(estimatedCost);
  output.grossProfit.textContent = currency.format(grossProfit);
  output.profitMargin.textContent = `${profitMargin.toFixed(2)}%`;
  output.commissionPayable.textContent = currency.format(commissionPayable);
  output.taxAmount.textContent = currency.format(taxAmount);
  output.finalPayable.textContent = currency.format(finalPayable);

  output.dealAdvice.className = "note";
  if (profitMargin < 10) {
    output.dealAdvice.textContent = "Low margin. Review price, discount or cost before accepting.";
    output.dealAdvice.classList.add("danger");
  } else if (profitMargin < 20) {
    output.dealAdvice.textContent = "Margin is tight. Accept only if the strategic value is strong.";
    output.dealAdvice.classList.add("warning");
  } else {
    output.dealAdvice.textContent = "Healthy margin. Deal looks commercially acceptable.";
  }

  return {
    dealName,
    grossValue,
    discountAmount,
    netRevenue,
    estimatedCost,
    grossProfit,
    profitMargin,
    commissionPayable,
    taxAmount,
    finalPayable
  };
}

Object.values(fields).forEach((field) => {
  field.addEventListener("input", calculateDeal);
});

document.getElementById("resetBtn").addEventListener("click", () => {
  fields.dealName.value = "Sample Deal";
  fields.quantity.value = 30;
  fields.unitPrice.value = 25000;
  fields.discount.value = 5;
  fields.costPercent.value = 70;
  fields.commission.value = 2;
  fields.tax.value = 5;
  calculateDeal();
});

document.getElementById("copyBtn").addEventListener("click", async () => {
  const d = calculateDeal();
  const summary = `Deal: ${d.dealName}
Gross Value: ${currency.format(d.grossValue)}
Discount: ${currency.format(d.discountAmount)}
Net Revenue: ${currency.format(d.netRevenue)}
Cost: ${currency.format(d.estimatedCost)}
Gross Profit: ${currency.format(d.grossProfit)}
Margin: ${d.profitMargin.toFixed(2)}%
Commission: ${currency.format(d.commissionPayable)}
Tax/VAT: ${currency.format(d.taxAmount)}
Final Payable: ${currency.format(d.finalPayable)}`;

  try {
    await navigator.clipboard.writeText(summary);
    alert("Deal summary copied.");
  } catch (error) {
    alert("Copy failed. Please copy manually.");
  }
});

calculateDeal();
