const form = document.getElementById('patientForm');
const tableBody = document.querySelector('#patientsTable tbody');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const age = document.getElementById('age').value;
  const condition = document.getElementById('condition').value;

  const row = document.createElement('tr');

  row.innerHTML = `
    <td>${name}</td>
    <td>${age}</td>
    <td>${condition}</td>
    <td><button onclick="deleteRow(this)">Delete</button></td>
  `;

  tableBody.appendChild(row);
  form.reset();
});

function deleteRow(button) {
  button.parentElement.parentElement.remove();
}