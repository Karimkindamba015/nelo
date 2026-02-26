
function label(){

const selectElement = document.querySelector('.js-select')

const place = selectElement.value;
console.log(place) ;
const CurrentTanzania = ` Current Location:<img class="tanzania" src="images/tanzania.png" alt="">`

const CurrentKenya = ` Current Location:<img class="tanzania" src="images/kenya.png" alt="">`

const CurrentAmerica = ` Current Location:<img class="tanzania" src="images/america.png" alt="">`



    if(place === 'tanzania'){  
      document.querySelector('.label').innerHTML = 
      `${CurrentTanzania}`
  }else if(place === 'kenya'){
    document.querySelector('.label').innerHTML = 
      `${CurrentKenya}`
      console.log(place) ;
  }else if(place === 'america'){
    document.querySelector('.label').innerHTML = 
      `${CurrentAmerica}`
  }


}

label();


function mode(){
const select = document.querySelector('.jsSelect');
const body = document.querySelector('body');
  const mode = select.value;

if(mode === 'dark'){
  body.classList.add('dark-mode');
  body.classList.remove('light-mode');
}else{
  body.classList.add('light-mode');
  body.classList.remove('dark-mode');
}

}

