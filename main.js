//auto calculation of OPD Census
const x = document.getElementById("new");
const y=document.getElementById("old");
const z = document.getElementById("total");

function opdCensus(){
    const newP = parseFloat(x.value);
    const oldP=parseFloat(y.value);
    z.value =newP+oldP;
}
x.addEventListener("input",opdCensus);
y.addEventListener("input",opdCensus); 

document.getElementById("phcReport").addEventListener("submit", function(e) {
    e.preventDefault(); // prevent default page reload

    const form = e.target;

    fetch("https://script.google.com/macros/s/AKfycbw_dn7UZL3S0XYwy_37hoCyUk7VUhypTnCD4pR1M7wNWPuKWRX3DiAASL9CnH828eI2Kg/exec", {
        method: "POST",
        body: new FormData(form)
    }).catch(err => console.error(err));
    window.alert("Success! Your report is submitted to BMOH Office");

    // ✅ Instantly clear the form (user sees a fresh form right away)
    form.reset();
});