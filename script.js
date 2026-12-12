const title = document.getElementById("title");
const author = document.getElementById("author");
const isbn = document.getElementById("isbn");
const button = document.getElementById("submit");
const t_body = document.getElementById("book-list");

button.addEventListener("click", (e)=>{
	let v1 = title.value;
	let v2 = author.value;
	let v3 = isbn.value;

	const row = document.createElement("tr");
	const cell1 = document.createElement("td");
	const cell2 = document.createElement("td");
	const cell3 = document.createElement("td");
	
	cell1.innerText = v1;
	cell2.innerText = v2;
	cell3.innerText = v3;

	row.appendChild(cell1);
	row.appendChild(cell2);
	row.appendChild(cell3);
	t_body.appendChild(row);

	const cell4 = document.createElement("td");
	const btn = document.createElement("button");
	
	btn.textContent = "X";
	btn.type = "button";

	cell4.appendChild(btn);
	row.appendChild(cell4);

	title.value = "";
	author.value = "";
	isbn.value = "";
	
	btn.addEventListener("click",(event)=>{
		row.remove();
	});
});
