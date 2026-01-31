var aids = [
  { type: "غذاء", area: "غزة", date: "10/1/2026", status: "متاح" },
  { type: "دواء", area: "رفح", date: "12/1/2026", status: "مكتمل" },
  { type: "مياه", area: "خانيونس", date: "15/1/2026", status: "متاح" }
];

var table = document.getElementById("aidTable").querySelector("tbody");

aids.forEach(function(aid){
  table.innerHTML += `
    <tr>
      <td>${aid.type}</td>
      <td>${aid.area}</td>
      <td>${aid.date}</td>
      <td class="${aid.status === "متاح" ? "text-success" : "text-danger"} fw-bold">
        ${aid.status}
      </td>
    </tr>
  `;
});

document.getElementById("requestForm").addEventListener("submit", function(e){
  e.preventDefault();
  document.getElementById("formMsg").innerText = "تم إرسال الطلب بنجاح";
  this.reset();
});
