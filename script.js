
const apiKey = "1c908561e1bb022d16af88737c5a6f32"; // 🔥 Replace this

async function getWeather(cityName) {

    const city = cityName || document.getElementById("searchInput").value;

    if (!city) return alert("Enter city name");

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${"1c908561e1bb022d16af88737c5a6f32"}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod !== 200) {
            alert("City not found");
            return;
        }

        document.getElementById("city").innerText = data.name;
        document.getElementById("temp").innerText = Math.round(data.main.temp) + "°C";
        document.getElementById("condition").innerText = data.weather[0].main;
        document.getElementById("wind").innerText = data.wind.speed + " km/h";
        document.getElementById("humidity").innerText = data.main.humidity + "%";

        document.getElementById("icon").src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        const now = new Date();
        document.getElementById("date").innerText =
            now.toDateString() + " | Updated at " + now.toLocaleTimeString();

    } catch (error) {
        alert("Error fetching data");
    }


    const container = document.getElementById("forecastContainer");

    if (!container) {
        console.log("forecastContainer not found");
        return;
    }

    container.innerHTML = "Loading...";

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${"1c908561e1bb022d16af88737c5a6f32"}`
        );

        const data = await response.json();

        console.log("Forecast Data:", data); // 🔥 See if data is coming

        if (data.cod !== "200") {
            container.innerHTML = "Forecast not available";
            return;
        }

        container.innerHTML = "";

        data.list.slice(0, 4).forEach(item => {

            const date = new Date(item.dt_txt);

            const card = document.createElement("div");
            card.classList.add("forecast-card");

            card.innerHTML = `
                <p>${date.toLocaleDateString('en-US', { weekday: 'short' })}</p>
                <p>${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png">
                <h3>${Math.round(item.main.temp)}°</h3>
                <div class="small-info">
                    🌬 ${item.wind.speed} km/h | 💧 ${item.main.humidity}%
                </div>
                <p>${item.weather[0].main}</p>
            `;

            container.appendChild(card);
        });

    } catch (error) {
        console.log("Forecast Error:", error);
        container.innerHTML = "Error loading forecast";
    }
    getForecast(data.name);

}

getWeather("kalol");


// login process
function register() {

let email = document.getElementById("regEmail").value
let password = document.getElementById("regPassword").value

let user = {
email: email,
password: password
}

// localStorage.setItem("user", JSON.stringify(user))

alert("Registration Successful")

window.location.href = "index.html"

}


function login(){

let email = document.getElementById("email").value
let password = document.getElementById("password").value

let storedUser = JSON.parse(localStorage.getItem("user"))

if(email === "parthlakhani128@gmail.com" && password === "123456" ){

alert("Login Successful")

window.location.href = "index.html"

}else{

alert("Invalid Login")

}

}


function logout(){

alert("Logged Out")

window.location.href = "index.html"

}




