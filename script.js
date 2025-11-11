const INPUT_ITEM = document.getElementById('item')
const INPUT_QUANTITY = document.getElementById('quantity')
const BUTTON_ADD = document.getElementById('submit')
const MESSAGE1 = document.getElementById('message1')
const MESSAGE2 = document.getElementById('message2')
const SHOOPINGLIST = document.querySelector('.shoopingList')


BUTTON_ADD.addEventListener('click', () =>{

    const item = INPUT_ITEM.value.trim();
    let quantity = INPUT_QUANTITY.value;
    const shoop = Array.from(SHOOPINGLIST.querySelectorAll("li")).map(li => li.textContent.split('=')[0].trim().toLowerCase());

    if (shoop.includes(item.toLowerCase())){
        
       INPUT_ITEM.classList.add("duplicate")
       MESSAGE1.textContent = "That item already exists in the list!"
       return;
    }
   

    if (isNaN(quantity) || quantity < 1 || quantity === ''){
        
        MESSAGE2.textContent = "Please introduce a number"
        return;

    }

    quantity = parseInt(quantity)

    
    let para = document.createElement('li');
    let list = document.createTextNode(`${item} = ${quantity}` )
    para.insertBefore(list, list.firstChild);
    SHOOPINGLIST.prepend(para);


    INPUT_ITEM.value = "";
    INPUT_QUANTITY.value= "";
    MESSAGE1.textContent="";
    MESSAGE2.textContent="";
})