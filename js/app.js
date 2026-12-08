(() => {
  const basicInput = document.getElementById("basic-phone");
  const basicHint = document.getElementById("basic-hint");
  const premiumInput = document.getElementById("premium-phone");
  const premiumField = document.getElementById("premium-field");
  const status = document.getElementById("phone-status");
  const icon = document.getElementById("validation-icon");
  const countryButton = document.getElementById("country-button");
  const countryMenu = document.getElementById("country-menu");
  const dialCode = document.querySelector(".dial-code");
  const flag = countryButton.querySelector(".flag");
  let currentCountry = "IN";

  function digitsOnly(value, max=10) {
    return value.replace(/\D/g,"").slice(0,max);
  }
  basicInput.addEventListener("input", () => {
    const value=digitsOnly(basicInput.value);
    basicInput.value=value;
    basicHint.textContent=value.length===10?"10-digit phone number entered":value.length?`${value.length}/10 digits`:"";
  });
  function validatePremium() {
    const value=digitsOnly(premiumInput.value);
    premiumInput.value=value;
    premiumField.classList.remove("valid","invalid");
    icon.textContent="";
    if(!value){
      status.textContent="";
      return;
    }
    if(value.length===10){
      premiumField.classList.add("valid");
      status.textContent="Valid phone number";
    }else{
      premiumField.classList.add("invalid");
      status.textContent=`Enter ${10-value.length} more digit${10-value.length===1?"":"s"}`;
    }
  }
  premiumInput.addEventListener("input",validatePremium);
  countryButton.addEventListener("click",()=>{
    const open=countryButton.getAttribute("aria-expanded")==="true";
    countryMenu.hidden=open;
    countryButton.setAttribute("aria-expanded",String(!open));
  });
  countryMenu.querySelectorAll("button").forEach(option=>{
    option.addEventListener("click",()=>{
      currentCountry=option.dataset.country;
      dialCode.textContent=option.dataset.code;
      flag.textContent=option.querySelector("span").textContent;
      countryButton.setAttribute("aria-label",`Country code ${option.textContent.trim()}`);
      countryMenu.hidden=true;
      countryButton.setAttribute("aria-expanded","false");
      premiumInput.value="";
      validatePremium();
      premiumInput.focus();
    });
  });
  document.addEventListener("click",event=>{
    if(!premiumField.contains(event.target)){
      countryMenu.hidden=true;
      countryButton.setAttribute("aria-expanded","false");
    }
  });
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"){
      countryMenu.hidden=true;
      countryButton.setAttribute("aria-expanded","false");
    }
  });
})();
