var firstnameBox = document.getElementById('firstName');
var lastnameBox = document.getElementById('lastName');
var userBox = document.getElementById('username');
var emailBox = document.getElementById('email');
var addressBox = document.getElementById('address');
var countryBox = document.getElementById('country');
var stateBox = document.getElementById('state');
var zipBox = document.getElementById('zip');  
var ccnmeBox = document.getElementById('cc-name'); 
var ccnumberBox = document.getElementById('cc-number');  
var ccexpirationBox = document.getElementById('cc-expiration'); 

var myForm = document.querySelector('.needs-validation');

// --- SUBMIT FUNCTION ---
myForm.addEventListener('submit', function(event) {
    event.preventDefault();

    var allOrders = JSON.parse(localStorage.getItem('checkoutData')) || [];

    var formData = {
        fullname: firstnameBox.value + " " + lastnameBox.value,
        user: userBox.value,
        email: emailBox.value,
        addr: addressBox.value,
        country: countryBox.value,
        state: stateBox.value,
        zip: zipBox.value,
        cardName: ccnmeBox.value,
        cardNumber: ccnumberBox.value,
        expiry: ccexpirationBox.value
    };

    allOrders.push(formData);
    localStorage.setItem('checkoutData', JSON.stringify(allOrders));

    renderTable(); 
    myForm.reset();
});

function renderTable() {
    var allOrders = JSON.parse(localStorage.getItem('checkoutData')) || [];
    var rowsHTML = "";
    
    allOrders.forEach(function(item, index) {
        rowsHTML += `
            <tr>
                <td>${item.fullname}</td>
                <td>${item.user}</td>
                <td>${item.email}</td>
                <td>${item.addr}</td>
                <td>${item.country}</td>
                <td>${item.state}</td>
                <td>${item.zip}</td>
                <td>${item.cardName}</td>
                <td>${item.cardNumber}</td>
                <td>${item.expiry}</td>
                <td>

                    <button class="btn btn-warning btn-sm" onclick="updateData(${index})">Update</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteData(${index})">Delete</button>
                </td>
            </tr>`;
    });

    var tableHTML = `
        <h3 class="mt-5">All Checkout Orders</h3>
        <div class="table-responsive">
            <table class="table table-bordered table-hover mt-3">
                <thead class="table-dark">
                    <tr>
                        <th>Full Name</th><th>User</th><th>Email</th><th>Address</th>
                        <th>Country</th><th>State</th><th>Zip</th><th>Card Name</th>
                        <th>Card No</th><th>Expiry</th><th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${rowsHTML}
                </tbody>
            </table>
        </div>
    `;

    var targetDiv = document.getElementById('resultTable');
    targetDiv.innerHTML = tableHTML;
    targetDiv.style.display = "block";
}




function deleteData(index) {
    if (confirm("are you sure?")) {
        var allOrders = JSON.parse(localStorage.getItem('checkoutData'));
        allOrders.splice(index, 1);
        localStorage.setItem('checkoutData', JSON.stringify(allOrders));
        renderTable(); 
    }
}

function updateData(index) {
    var allOrders = x(localStorage.getItem('checkoutData'));
    var item = allOrders[index];

    firstnameBox.value = item.fullname.split(' ')[0] || "";
    lastnameBox.value = item.fullname.split(' ')[1] || "";
    userBox.value = item.user;
    emailBox.value = item.email;
    addressBox.value = item.addr;
    countryBox.value = item.country;
    stateBox.value = item.state;
    zipBox.value = item.zip;
    ccnmeBox.value = item.cardName;
    ccnumberBox.value = item.cardNumber;
    ccexpirationBox.value = item.expiry;

    
    allOrders.splice(index, 1);
    localStorage.setItem('checkoutData', JSON.stringify(allOrders));
    renderTable();

    alert("Are you want to update data .");
}

renderTable();
     

