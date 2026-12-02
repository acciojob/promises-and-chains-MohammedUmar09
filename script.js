//your JS code here. If required.

let submitBtn = document.getElementById("btn");
submitBtn.addEventListener("click", submitFunc);


function submitFunc(event){
	let age = document.getElementById("age").value;
	let name = document.getElementById("name").value;
	console.log(age);
	console.log(name);
	
	if(age == "" || name == ""){
		alert("Please enter valid details.");
		return;
	}

	//creating promise
	let myPromise = new Promise((resolve, reject) => {
		if(age >= 18){
			setTimeout(() => {
				resolve(`Welcome,${name}. You can vote.`);
			}, 4000);
		}
		
		if(age < 18){
			setTimeout(() => {
				reject(`Oh sorry ${name}. You aren't old enough.`);
			}, 4000);
		}
	});

	//promise handling
	myPromise.then((message) => {
		alert(message);
	}).catch((err) => {
		alert(err);
	});
}
