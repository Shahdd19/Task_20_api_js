(function getApi() {
    var xhttp = new XMLHttpRequest;
    xhttp.onreadystatechange = function(){

        if(this.readyState==4 && this.status==200){
            var result = this.responseText;
            var xjson = JSON.parse(result);
            var productt = xjson.products;
            var myText = "";
            for(var i=0 ;i<productt.length ;i++){
                var cartoona = `
                <div class="col-md-4 text-center mb-4">
                    <img src="${productt[i].images[0]}" class="img-fluid"></img>
                    <h4>${productt[i].title}</h4>
                    <h5>${productt[i].category}</h5>
                    <h6>${productt[i].price}</h6>
                </div>
                `;

                myText = myText +cartoona;  

            }

            document.querySelector(".test").innerHTML = myText;
            
        }
    }

    xhttp.open("GET","https://dummyjson.com/products",true);
    xhttp.send();

})();