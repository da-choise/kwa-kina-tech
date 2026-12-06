const WHATSAPP_NUMBER = "254700000000"; // Replace with Kwa-Kina WhatsApp Business number

const tabButtons = document.querySelectorAll(".tab-btn");
const postPanel = document.getElementById("post-construction-panel");
const kitchenPanel = document.getElementById("kitchen-degreasing-panel");
const propertyTier = document.getElementById("property-tier");
const kitchenTier = document.getElementById("kitchen-tier");
const kitchenAddons = document.querySelectorAll(".kitchen-addon");
const dispatchZone = document.getElementById("dispatch-zone");
const siteLocation = document.getElementById("site-location");
const needEtims = document.getElementById("need-etims");
const selectedSummary = document.getElementById("selected-summary");
const totalAmount = document.getElementById("total-amount");
const whatsappBtn = document.getElementById("whatsapp-btn");

let activeService = "post-construction";

function formatKes(value) {
  return `KES ${Number(value).toLocaleString("en-KE")}`;
}

function updateQuote() {
  const zoneFee = Number(dispatchZone.value);
  const zoneLabel = dispatchZone.selectedOptions[0].dataset.label;
  const locationText = siteLocation.value.trim() || "To be shared on WhatsApp";
  const etimsText = needEtims.checked ? "Yes (eTIMS Invoice Needed)" : "No";

  let serviceTotal = 0;
  let breakdownLines = [];

  if (activeService === "post-construction") {
    const opt = propertyTier.selectedOptions[0];
    serviceTotal = Number(opt.value);
    breakdownLines.push("Service: Post-Construction Mobile Cleaning");
    breakdownLines.push(`Tier: ${opt.dataset.label} (${formatKes(serviceTotal)})`);
  } else {
    const baseOpt = kitchenTier.selectedOptions[0];
    const basePrice = Number(baseOpt.value);
    const chosenAddons = Array.from(kitchenAddons).filter((cb) => cb.checked);
    const addonsTotal = chosenAddons.reduce((sum, cb) => sum + Number(cb.value), 0);

    serviceTotal = basePrice + addonsTotal;
    breakdownLines.push("Service: Kitchen Deep Cleaning & Thermal Degreasing");
    breakdownLines.push(`Base: ${baseOpt.dataset.label} (${formatKes(basePrice)})`);

    if (chosenAddons.length > 0) {
      const addonNames = chosenAddons.map((cb) => cb.dataset.label).join(", ");
      breakdownLines.push(`Add-Ons: ${addonNames} (+${formatKes(addonsTotal)})`);
    }
  }

  const grandTotal = serviceTotal + zoneFee;
  selectedSummary.textContent = breakdownLines.join(" • ");
  totalAmount.textContent = formatKes(grandTotal);

  const message = [
    "Hello Kwa-Kina Mobile Technical, I'd like to book/request a quote:",
    ...breakdownLines,
    `Mobilization: ${zoneLabel} (+${formatKes(zoneFee)})`,
    `Estimated Total: ${formatKes(grandTotal)}`,
    `Site Location: ${locationText}`,
    `KRA eTIMS Receipt: ${etimsText}`
  ].join("\n");

  whatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeService = btn.dataset.service;
    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    postPanel.classList.toggle("active", activeService === "post-construction");
    kitchenPanel.classList.toggle("active", activeService === "kitchen-degreasing");
    updateQuote();
  });
});

[propertyTier, kitchenTier, dispatchZone, siteLocation, needEtims, ...kitchenAddons].forEach((el) => {
  el.addEventListener("input", updateQuote);
  el.addEventListener("change", updateQuote);
});

updateQuote();
