const base_url = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies"

const dropdown = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromcurrency = document.querySelector(".from select")
const tocurrency = document.querySelector(".to select")
const msg = document.querySelector(".msg");

for (let select of dropdown) {
    for (let currencycode in countryList) {
        let newopt = document.createElement("option");
        newopt.innerText = currencycode;
        newopt.value = currencycode;
        if (select.name === "from" && currencycode === "USD") {
            newopt.selected = "selected";
        } else if (select.name === "to" && currencycode === "INR") {
            newopt.selected = "selected";
        }
        select.append(newopt);
    }
    select.addEventListener("change", (evt) =>{
        updateflag(evt.target);

    });

}

const updateflag = (element) => {
    let currencycode = element.value;
    let countrycode = countryList[currencycode];
    let newsrc = `https://flagsapi.com/${countrycode}/flat/64.png`
    let img = element.parentElement.querySelector("img");
    img.src = newsrc;

}

btn.addEventListener("click", async (evt) =>{
    evt.preventDefault();
    let amount = document.querySelector(".amount input");
    let amtval = amount.value
    if (amtval === "" || amtval <1){
        amtval = 1;
        amount.value = "1";
    }

    const url = `${base_url}/${fromcurrency.value.toLowerCase()}.json`;
    let response = await fetch(url);
    let data = await response.json();
    let rate = data[fromcurrency.value.toLowerCase()][tocurrency.value.toLowerCase()];
    console.log(` ${fromcurrency.value} = ${rate} ${tocurrency.value}`);
    let finalamount = rate*amtval
    msg.innerText = `${amtval} ${fromcurrency.value} = ${finalamount} ${tocurrency.value}`
})

