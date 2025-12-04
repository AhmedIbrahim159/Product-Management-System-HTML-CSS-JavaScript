let title=document.getElementById('title')
let price=document.getElementById('price')
let taxes=document.getElementById('taxes')
let ads=document.getElementById('ads')
let discount=document.getElementById('discount')
let total=document.getElementById('total')
let count=document.getElementById('count')
let category=document.getElementById('category')
let submit=document.getElementById('submit')


function getTotal(){
    if (price.value !='') {
        let result = (+price.value + +taxes.value + +ads.value)
        total.innerHTML=result;
        if (discount.value !='') {
            total.innerHTML=result-(result/100*discount.value);
        }
        total.style.backgroundColor= 'rgb(80, 7, 80)';
    }else{
        total.innerHTML='';
        total.style.backgroundColor= 'rgb(51, 0, 51)';
    }
}

let datePro ;
if (localStorage.product !=null) {
    datePro=JSON.parse(localStorage.product)
    
}else{
    datePro=[]
}

submit.onclick = function(){
    let newPro={
        title:title.value,
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value+'%',
        total:total.innerHTML,
        count:count.value,
        category:category.value,
    }
    if (newPro.count >1) {
        for (let index = 0; index < newPro.count; index++) {
            datePro.push(newPro);            
        }
    } else {
        datePro.push(newPro);
    }
    localStorage.setItem('product',JSON.stringify(datePro))
    console.log(datePro)
    printData()
    clearData()
}

function clearData(){
    title.value='';
    price.value='';
    taxes.value='';
    ads.value='';
    discount.value= '';
    total.innerHTML='';
    count.value='';
    category.value='';
}

function printData(params) {
    let table = '';
    for (let i = 0; i < datePro.length; i++) {
        table+=`
        <tr>
            <td>${i+1}</td>
            <td>${datePro[i].title}</td>
            <td>${datePro[i].price}</td>
            <td>${datePro[i].taxes}</td>
            <td>${datePro[i].ads}</td>
            <td>${datePro[i].discount}</td>
            <td>${datePro[i].total}</td>
            <td>${datePro[i].category}</td>
            <td><button onclick="upData(${i})" id="update">update</button></td>
            <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
            
            </tr>
        `
    }
    document.getElementById('tbody').innerHTML=table
    let btnD=document.getElementById('deleteAll')
    if(datePro.length>0){
        btnD.innerHTML=`
        <button onclick="deleteAll()">Delete All (${datePro.length})</button>
        `
    }else{
        btnD.innerHTML=''
    }
}
printData()



function deleteData(i){
    datePro.splice(i,1)
    localStorage.product=JSON.stringify(datePro);
    printData()
}

function deleteAll(){
    localStorage.clear()
    datePro.splice(0)
    printData()
}

function upData(i) {
    title.value=datePro[i].title
    price.value=datePro[i].price
    taxes.value=datePro[i].taxes
    ads.value=datePro[i].ads
    discount.value=datePro[i].discount
    category.value=datePro[i].category

    getTotal()
}