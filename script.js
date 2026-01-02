let userData = [];
async function fetchUser() {
 await fetch('https://randomuser.me/api/?results=24').then((res) => res.json())
.then((data) => (userData = data.results))
console.log(userData);
}
const userDisplay = async () => {
await fetchUser();

const dateParser = (date) => {
    let newDate = new Date(date).toLocaleDateString("de-DE",{
     year: "numeric",
     month:"long",
     day:"numeric",
    })
    return newDate;
};
const Daycalc = date =>{
    let today = new Date();
    let todayTimestamp = Date.parse(today);
    let timestamp = Date.parse(date);


    return Math.ceil((todayTimestamp - timestamp) / 8.64e7);

}

 document.body.innerHTML = userData.map((user) => {
   return `<div class="card">
   <img src=${user.picture.large} alt="Bild von ${user.name.last}">
   <h3>${user.name.first} ${user.name.last}</h3>
   <p> ${user.location.city}, ${dateParser(user.dob.date)}</p>
   <em>Teilnehmer seit : ${Daycalc(user.registered.date)} Tag</em>
   </div>
   `
}).join("");
};
userDisplay();
