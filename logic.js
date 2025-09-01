const apiKey = '66e0ecadfbdf0da0ebd048e01af00c8c';
const card = document.querySelector('.card');
const input = document.querySelector('.card__input');
const temp = document.querySelector('.card__title-temp');
const curCity = document.querySelector('.card__title-city')
const windSpeed = document.querySelector('.card__wind-speed');
const hum = document.querySelector('.card__hum-persent');
const icon = document.querySelector('.card__weather-icon');
const date = document.getElementById('date');
const cardInner = document.querySelector('.card__inner')

const searchBtn = document.getElementById('searchBtn');

const showDate = () => {
const now = new Date();
const day = now.getDate();
const monthName = now.toLocaleDateString('en', {month:"long"});
date.innerHTML = `${day} ${monthName}`;
}

async function getWeather(city) {
city = city.trim();
if(!city) return;

try{
const responce = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
if (!responce.ok) throw new Error('City not found');

const result = await responce.json();
console.log(result);

const iconUrl = `https://openweathermap.org/img/wn/${result.weather[0].icon}@4x.png`;
icon.src = iconUrl
curCity.innerHTML = result.name
temp.innerHTML = result.main.temp + " ℃"
windSpeed.innerHTML = result.wind.speed
hum.innerHTML = result.main.humidity
cardInner.classList.add('card__inner--active');
} catch(err){
alert(err);
}
}

searchBtn.addEventListener('click', () => {
getWeather(input.value);
})

showDate();


input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        searchBtn.click();
    }
});

