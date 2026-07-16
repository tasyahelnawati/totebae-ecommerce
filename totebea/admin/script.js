function loginAdmin(){

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if(username==="admin" && password==="admin123"){

        window.location.href="dashboard.html";

    }else{

        alert("Username atau Password salah!");

    }

}
function logoutAdmin(){

    window.location.href="login.html";

}
const productForm = document.querySelector(".product-form");

if(productForm){

    productForm.addEventListener("submit", function(e){

        e.preventDefault();

        const name = productForm.querySelectorAll("input")[0].value;
        const price = productForm.querySelectorAll("input")[1].value;
        const stock = productForm.querySelectorAll("input")[2].value;

        const image = productForm.querySelectorAll("input")[3].files[0];

        let reader = new FileReader();

        reader.onload = function(){

            let products = JSON.parse(localStorage.getItem("products")) || [];

            products.push({

                name:name,

                price:price,

                stock:stock,

                image:reader.result

            });

            localStorage.setItem("products",JSON.stringify(products));

            alert("Produk berhasil ditambahkan!");

            window.location.href="products.html";

        }

        if(image){

            reader.readAsDataURL(image);

        }

    });

}
const productTable = document.getElementById("productTable");

if(productTable){

    let products = JSON.parse(localStorage.getItem("products")) || [];

    products.forEach((product,index)=>{

        productTable.innerHTML += `

        <tr>

            <td>
                <img src="${product.image}">
            </td>

            <td>${product.name}</td>

            <td>Rp ${product.price}</td>

            <td>${product.stock}</td>

            <td>

                <button class="edit-btn"
                onclick="editProduct(${index})">

                    Edit

                </button>

                <button class="delete-btn"
                onclick="deleteProduct(${index})">

                    Hapus

                </button>

            </td>

        </tr>

        `;

    });

}
function deleteProduct(index){

    let products = JSON.parse(localStorage.getItem("products")) || [];

    if(confirm("Yakin ingin menghapus produk ini?")){

        products.splice(index,1);

        localStorage.setItem("products",JSON.stringify(products));

        location.reload();

    }

}
function editProduct(index){

    localStorage.setItem("editIndex",index);

    window.location.href="edit-product.html";

}
function editProduct(index){

    localStorage.setItem("editIndex",index);

    window.location.href="edit-product.html";

}

const editForm = document.getElementById("editForm");

if(editForm){

    editForm.addEventListener("submit", function(e){

        e.preventDefault();

        let products =
        JSON.parse(localStorage.getItem("products")) || [];

        let index =
        localStorage.getItem("editIndex");

        products[index].name =
        document.getElementById("editName").value;

        products[index].price =
        document.getElementById("editPrice").value;

        products[index].stock =
        document.getElementById("editStock").value;

        localStorage.setItem(
            "products",
            JSON.stringify(products)
        );

        alert("Produk berhasil diperbarui");

        window.location.href="products.html";

    });

}
// =========================
// LOAD ORDERS
// =========================

function loadOrders() {

    const table = document.getElementById("ordersTable");

    if (!table) {
        console.log("ordersTable tidak ditemukan");
        return;
    }

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    console.log("Data Orders:", orders);

    table.innerHTML = "";

    if (orders.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center;">
                    Belum ada pesanan
                </td>
            </tr>
        `;
        return;
    }

    orders.forEach((order, index) => {

        table.innerHTML += `
<tr>

    <td>${order.id}</td>

    <td>${order.date}</td>

    <td>${order.total}</td>

    <td>${order.payment}</td>

    <td>

        <span class="status-${order.status.toLowerCase()}">
            ${order.status}
        </span>

    </td>

    <td>

        <button onclick="changeStatus(${index})">
            Ubah Status
        </button>

    </td>

</tr>
`;

    });

}

loadOrders();
function changeStatus(index){

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    if(orders[index].status === "Menunggu"){

        orders[index].status = "Proses";

    }else if(orders[index].status === "Proses"){

        orders[index].status = "Selesai";

    }

    localStorage.setItem("orders", JSON.stringify(orders));

    loadOrders();

}
// =========================
// DASHBOARD ADMIN
// =========================

function loadDashboard() {

    const totalProduk = document.getElementById("totalProduk");
    const totalOrder = document.getElementById("totalOrder");
    const totalWishlist = document.getElementById("totalWishlist");

    if (!totalProduk) return;

    let products = JSON.parse(localStorage.getItem("products")) || [];
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    totalProduk.textContent = products.length;
    totalOrder.textContent = orders.length;
    totalWishlist.textContent = wishlist.length;

    let totalPendapatan = 0;

    orders.forEach((order, index) => {
        totalPendapatan += Number(
            order.total.replace(/[^\d]/g, "")
        );
    });

    const cards = document.querySelectorAll(".card h2");

    if(cards[3]){
        cards[3].textContent =
        "Rp " + totalPendapatan.toLocaleString("id-ID");
    }

}

loadDashboard();
// =========================
// LOAD CUSTOMERS
// =========================

function loadCustomers() {

    const table = document.getElementById("customerTable");

    if (!table) return;

    let customers =
    JSON.parse(localStorage.getItem("customers")) || [];

    table.innerHTML = "";

    if(customers.length === 0){

        table.innerHTML = `
        <tr>
            <td colspan="5" style="text-align:center;">
                Belum ada customer
            </td>
        </tr>
        `;

        return;
    }

    customers.forEach((customer,index)=>{

        table.innerHTML += `
        <tr>

            <td>${index+1}</td>

            <td>${customer.name}</td>

            <td>${customer.email}</td>

            <td>${customer.phone}</td>

            <td>${customer.address}</td>

        </tr>
        `;

    });

}

loadCustomers();