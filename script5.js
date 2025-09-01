// ---------------- To-Do App ----------------
function loadTodos() {
  const todos = JSON.parse(localStorage.getItem("todos")) || [];
  const todoList = document.getElementById("todoList");
  todoList.innerHTML = "";
  todos.forEach((todo, index) => {
    let li = document.createElement("li");
    li.innerHTML = `
      ${todo}
      <button onclick="deleteTodo(${index})">❌</button>
    `;
    todoList.appendChild(li);
  });
}

function addTodo() {
  const input = document.getElementById("todoInput");
  if (input.value.trim() === "") return;
  let todos = JSON.parse(localStorage.getItem("todos")) || [];
  todos.push(input.value);
  localStorage.setItem("todos", JSON.stringify(todos));
  input.value = "";
  loadTodos();
}

function deleteTodo(index) {
  let todos = JSON.parse(localStorage.getItem("todos")) || [];
  todos.splice(index, 1);
  localStorage.setItem("todos", JSON.stringify(todos));
  loadTodos();
}

window.onload = loadTodos;

// ---------------- Product Listing ----------------
const products = [
  { name: "Laptop", category: "tech", price: 800 },
  { name: "Headphones", category: "tech", price: 150 },
  { name: "Shirt", category: "fashion", price: 40 },
  { name: "Shoes", category: "fashion", price: 120 }
];

function displayProducts(list) {
  const container = document.getElementById("productList");
  container.innerHTML = "";
  list.forEach(p => {
    let div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <h3>${p.name}</h3>
      <p>Category: ${p.category}</p>
      <p>Price: $${p.price}</p>
    `;
    container.appendChild(div);
  });
}

function filterProducts() {
  const category = document.getElementById("filterCategory").value;
  let filtered = products;
  if (category !== "all") {
    filtered = products.filter(p => p.category === category);
  }
  displayProducts(filtered);
}

function sortProducts() {
  const order = document.getElementById("sortPrice").value;
  let sorted = [...products];
  sorted.sort((a, b) => order === "asc" ? a.price - b.price : b.price - a.price);
  displayProducts(sorted);
}

// Initial Load
displayProducts(products);