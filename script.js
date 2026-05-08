
var appName = "Async Dashboard";


let statusMessage = "Starting...";

const API_URL = "https://69d6316a1c120e733ccdd1a3.mockapi.io/v1/api/wit-sod/users";

statusMessage = "Updated message";

{
  let insideBlock = "I exist only here";
  console.log(insideBlock);
}

const statusEl = document.getElementById("status");
const userEl = document.getElementById("user");
const usersEl = document.getElementById("users");
const stepsEl = document.getElementById("steps");
const btn = document.getElementById("loadBtn");


function loadMessage(callback) {
  statusEl.textContent = "Loading...";

  setTimeout(function () {
    statusEl.textContent = "Data loaded successfully";
    stepsEl.innerHTML += "<p>1. Loading...</p>";
    callback();
  }, 2000);
}


function getUser(callback) {
  setTimeout(() => {
    const user = { name: "Elyse", role: "Student" };

    userEl.innerHTML = `Welcome ${user.name} (${user.role})`;
    stepsEl.innerHTML += "<p>2. User Loaded</p>";

    callback(user);
  }, 2000);
}



function fetchUsers(callback) {


  statusEl.textContent = "Loading users...";
  usersEl.innerHTML = "";

  fetch(API_URL)
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {


      setTimeout(function () {
        callback(data);
      }, 2000);

    })
    .catch(function () {
      callback(null);
    });
}


function displayUsers(users) {
  if (!users) {
    statusEl.textContent = "Failed to load users";
    return;
  }

  statusEl.textContent = "Users Loaded";

  users.forEach(function (u) {
    const div = document.createElement("div");
    div.className = "user";

    // basic info
    div.innerHTML = `
      <p>Name: ${u.name}</p>
    `;

    // create button
    const btn = document.createElement("button");
    btn.textContent = "Full Information";

    // add event to button
    btn.addEventListener("click", function () {
      showFullInfo(u);
    });

    div.appendChild(btn);
    usersEl.appendChild(div);
  });

  stepsEl.innerHTML += "<p>3. Users Fetched</p>";
  stepsEl.innerHTML += "<p>4. Done</p>";
}


function runApp() {
  stepsEl.innerHTML = "";

  loadMessage(function () {
    getUser(function (user) {
      fetchUsers(function (users) {
        displayUsers(users);
        console.log("All done");
      });
    });
  });
}


btn.addEventListener("click", function () {
  runApp();
});

function showFullInfo(user) {
  document.getElementById("boxGetting").style.display = "block";
  document.getElementById("getInfor").innerHTML=`<div>
    <h2 style='color: rgb(0, 77, 77);'>User Details:</h2> <br>
    Name:   ${user.name} <br><br>
    country:  ${user.country} <br><br>
    department: ${user.department} <br><br>
    salary: ${user.salary} <br><br>
    image: <img src="${user.image}"> <br><br>
    ID: ${user.id}
    </div>`;
  
}

function closeDiv(){
    document.getElementById("boxGetting").style.display = "none";
}