const questions = [
  ["Centralised enquiries","Do you record every enquiry from calls, WhatsApp, email and website forms in one place?"],
  ["No missed enquiries","Can you quickly identify every new enquiry that still needs a response?"],
  ["Fast first response","Does your team follow a defined response-time target for new enquiries?"],
  ["Customer details","Do you capture the customer's name, company, requirement and contact details?"],
  ["Quotation tracking","Can you see which enquiries have received quotations and when they were sent?"],
  ["Follow-up reminders","Are follow-ups scheduled instead of relying on memory?"],
  ["Lead status","Does every enquiry have a clear status, such as New, Quoted, Negotiation, Won or Lost?"],
  ["Team accountability","Is one person clearly responsible for the next action on each enquiry?"],
  ["Lost lead review","Do you record why enquiries are lost and review the reasons periodically?"],
  ["Daily sales visibility","Can you see pending enquiries, overdue follow-ups and sales outcomes at a glance?"]
];
const list = document.getElementById("checklist-items");
questions.forEach(([title, desc], index) => {
  const label = document.createElement("label");
  label.className = "check-item";
  label.innerHTML = `<input type="checkbox" value="${index}"><span><b>${String(index+1).padStart(2,"0")}. ${title}</b>${desc}</span>`;
  list.appendChild(label);
});
const boxes = [...document.querySelectorAll(".check-item input")];
const scoreEl = document.getElementById("score");
const statusEl = document.getElementById("score-status");
const messageEl = document.getElementById("score-message");
const progressEl = document.getElementById("progress-fill");
const progressLabel = document.getElementById("progress-label");
function updateScore() {
  const score = boxes.filter(x => x.checked).length;
  scoreEl.textContent = score;
  progressEl.style.width = `${score*10}%`;
  progressLabel.textContent = `${score} of 10 completed`;
  let status, message;
  if (score <= 3) {
    status = "High risk of missed leads";
    message = "Your enquiry process may depend too much on memory and manual follow-up. Start by recording every enquiry in one shared place and assigning an owner.";
  } else if (score <= 6) {
    status = "A basic process is in place";
    message = "You have some useful habits, but gaps may still cause delays. Prioritise quotation tracking, reminders and clear ownership.";
  } else if (score <= 8) {
    status = "Good foundations";
    message = "Your process has structure. Focus next on consistency, reviewing lost enquiries and making pending actions visible every day.";
  } else {
    status = "Strong lead discipline";
    message = "You have most of the core practices covered. Keep checking that the process is followed consistently as enquiry volume grows.";
  }
  if (score === 0) message = "Tick the practices you already follow. Your score and next steps will update automatically.";
  statusEl.textContent = status;
  messageEl.textContent = message;
}
boxes.forEach(box => box.addEventListener("change", updateScore));
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("contact-form").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("form-feedback").textContent = "Form preview only — connect a secure form endpoint or backend to receive enquiries.";
});