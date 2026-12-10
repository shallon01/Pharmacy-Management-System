
const API_URL = 'http://localhost:5000/api/medicines';

const medicineForm = document.getElementById('medicineForm');
const medicineTable = document.getElementById('medicineTable');

const medicineId = document.getElementById('medicineId');
const medicineName = document.getElementById('medicine_name');
const category = document.getElementById('category');
const quantity = document.getElementById('quantity');
const price = document.getElementById('price');
const expiryDate = document.getElementById('expiry_date');

const saveButton = document.getElementById('saveButton');
const cancelButton = document.getElementById('cancelButton');

// Load all medicines
async function loadMedicines() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Failed to load medicines');
        }

        medicineTable.innerHTML = '';

        if (data.medicines.length === 0) {
            medicineTable.innerHTML = `
                <tr>
                    <td colspan="7">No medicines available</td>
                </tr>
            `;
            return;
        }

        data.medicines.forEach(medicine => {
            const row = document.createElement('tr');

            const values = [
                medicine.id,
                medicine.medicine_name,
                medicine.category || '-',
                medicine.quantity,
                Number(medicine.price).toFixed(2),
                medicine.expiry_date
                    ? String(medicine.expiry_date).slice(0, 10)
                    : '-'
            ];

            values.forEach(value => {
                const cell = document.createElement('td');
                cell.textContent = value;
                row.appendChild(cell);
            });

            const actions = document.createElement('td');

            const editButton = document.createElement('button');
            editButton.textContent = 'Edit';
            editButton.className = 'edit-btn';
            editButton.addEventListener('click', () => editMedicine(medicine));

            const deleteButton = document.createElement('button');
            deleteButton.textContent = 'Delete';
            deleteButton.className = 'delete-btn';
            deleteButton.addEventListener('click', () => deleteMedicine(medicine.id));

            actions.appendChild(editButton);
            actions.appendChild(deleteButton);
            row.appendChild(actions);

            medicineTable.appendChild(row);
        });

    } catch (error) {
        medicineTable.innerHTML = `
            <tr>
                <td colspan="7">Error: ${error.message}</td>
            </tr>
        `;
    }
}

// Add or update a medicine
medicineForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const medicine = {
        medicine_name: medicineName.value.trim(),
        category: category.value.trim(),
        quantity: Number(quantity.value),
        price: Number(price.value),
        expiry_date: expiryDate.value || null
    };

    const id = medicineId.value;

    const url = id ? `${API_URL}/${id}` : API_URL;
    const method = id ? 'PUT' : 'POST';

    try {
        const response = await fetch(url, {
            method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(medicine)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Operation failed');
        }

        alert(data.message);
        medicineForm.reset();
        resetForm();
        loadMedicines();

    } catch (error) {
        alert('Error: ' + error.message);
    }
});

// Prepare medicine for editing
function editMedicine(medicine) {
    medicineId.value = medicine.id;
    medicineName.value = medicine.medicine_name;
    category.value = medicine.category || '';
    quantity.value = medicine.quantity;
    price.value = medicine.price;
    expiryDate.value = medicine.expiry_date
        ? String(medicine.expiry_date).slice(0, 10)
        : '';

    document.getElementById('formTitle').textContent = 'Update Medicine';
    saveButton.textContent = 'Update Medicine';
    cancelButton.hidden = false;

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Delete a medicine
async function deleteMedicine(id) {
    if (!confirm('Are you sure you want to delete this medicine?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Delete failed');
        }

        alert(data.message);
        loadMedicines();

    } catch (error) {
        alert('Error: ' + error.message);
    }
}

// Reset form
function resetForm() {
    medicineId.value = '';
    document.getElementById('formTitle').textContent = 'Add New Medicine';
    saveButton.textContent = 'Add Medicine';
    cancelButton.hidden = true;
}

cancelButton.addEventListener('click', () => {
    medicineForm.reset();
    resetForm();
});

// Load medicines when page opens
loadMedicines();
