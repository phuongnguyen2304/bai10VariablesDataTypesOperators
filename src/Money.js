function convert() {
    let amount = Number(document.getElementById("amount").value);
    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;
    let result;
    // tỷ giá
    const rate = 26000;
    if (from === to){
        result = amount;
    }else if (from === "VND" && to === "USD"){
        result = amount | rate;
    }else {
        result = amount * rate;
    }
    document.getElementById("result").innerHTML =
        "Result: " + result.toFixed(2) + " " + to;
}