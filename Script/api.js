let myhttp = new XMLHttpRequest ;

myhttp.open ('GET' , 'https://forkify-api.herokuapp.com/api/search?q=pizza');

myhttp.send();

let allrecepi = [] ;

myhttp.addEventListener('load' , ()=>{

    allrecepi = JSON.parse(myhttp.response).recipes ;
    DisplayData();
});

function DisplayData(){
    var cartona = ``;
    for(var i =0 ; i< allrecepi.length ; i++){
        cartona +=`
        <div class="col-md-4">
        <div class="card">
            <img src="${allrecepi[i].image_url}" class="card-img" alt="">
            <h3>${allrecepi[i].title}</h3>
        </div>
        </div>
        `
    }
    document.getElementById('rowData').innerHTML = cartona ;
}
