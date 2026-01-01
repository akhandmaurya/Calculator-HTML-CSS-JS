// var result = document.getElementById("result");
// function append(value){result.value += value;}


var result = document.getElementById("result");

function append(value){
    // decimal sirf ek baar
    if(value === "."){
        if(result.value.includes(".")){
            return; // agar pehle se . hai to stop
        }
    }
    result.value += value;
}

function spt(){
    result.value=""
}

function de2(){
   result.value = result.value.slice(0,-1);
}

function calculator(){
    result.value = eval(result.value);
}