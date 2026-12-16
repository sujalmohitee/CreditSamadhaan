const $ = (id) => document.getElementById(id);
const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

// EMI = P * r * (1+r)^n / ((1+r)^n - 1)
function calcEmi(principal, annualRate, months) {
  const r = annualRate / 12 / 100;
  if (r === 0) return principal / months; // no interest: simple division
  const f = Math.pow(1 + r, months);
  return (principal * r * f) / (f - 1);
}

function clearResult() {
  ["emi", "principal", "interest", "total"].forEach((id) => ($(id).textContent = "–"));
  $("bar").style.width = "0";
  $("pct-p").textContent = "";
  $("pct-i").textContent = "";
}

function update() {
  const amount = parseFloat($("amount").value);
  const rate = parseFloat($("rate").value);
  const tenure = parseFloat($("tenure").value);
  const months = $("unit").value === "years" ? tenure * 12 : tenure;

  const okAmount = amount > 0;
  const okRate = rate >= 0 && rate <= 100;
  const okTenure = tenure > 0;

  $("err-amount").textContent = okAmount ? "" : "Enter a loan amount greater than 0.";
  $("err-rate").textContent = okRate ? "" : "Enter a rate between 0 and 100.";
  $("err-tenure").textContent = okTenure ? "" : "Enter a tenure greater than 0.";

  if (!okAmount || !okRate || !okTenure) return clearResult();

  const emi = calcEmi(amount, rate, months);
  const total = emi * months;
  const interest = total - amount;
  const principalPct = Math.round((amount / total) * 100);

  $("emi").textContent = inr.format(emi);
  $("principal").textContent = inr.format(amount);
  $("interest").textContent = inr.format(interest);
  $("total").textContent = inr.format(total);
  $("bar").style.width = principalPct + "%";
  $("pct-p").textContent = "Principal " + principalPct + "%";
  $("pct-i").textContent = "Interest " + (100 - principalPct) + "%";
}

["amount", "rate", "tenure", "unit"].forEach((id) => $(id).addEventListener("input", update));
update();
