const wheatherForm = document.getElementById("form");
const wheatherInput = document.getElementById("input");
const wheatherInfo = document.getElementById("box");

const apiKey = "b666b91108e7369b3bb59839a6d3c134";
let obj = [];

async function fetchApi(place) {
    try {
        const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${place}&appid=${apiKey}&units=metric`);
        const data = await res.json();
        obj = data;
    } 
    catch (error) {
        console.log("Error:", error);
    } 
    finally {
        console.log("Loading");
    }
}

async function renderPlace() {
    try {
        const place = wheatherInput.value;
        await fetchApi(place);
        console.log(obj);

        wheatherInfo.innerHTML = `
            <h1>Name: ${obj.name}</h1>
            <h1>Temperature: ${obj.main.temp} C</h1>
            <h1>Humidity: ${obj.main.humidity}</h1>
            <h1>Pressure: ${obj.main.pressure}</h1>
        `;
    } 
    catch (error) {
        console.log(error);
    }
}

wheatherForm.addEventListener("submit", (e)=>{
    e.preventDefault();
    renderPlace();
});
