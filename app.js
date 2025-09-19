function generate(){
    let tableNumber = document.getElementById('tableNumber').value;
    let tableWant = document.getElementById('tableWant').value;
   let resultDiv = document.getElementById('result');

    if(! tableNumber || !tableWant){
        resultDiv.innerHTML = "Invalid ! Please Try again";
        return;
    }
    let output = "";
    for (i = 1; i <=tableWant; i ++){
        output += tableNumber + ' x ' + i + ' = ' + (tableNumber * i) + '<br>';
    }
    resultDiv.innerHTML = output;
}