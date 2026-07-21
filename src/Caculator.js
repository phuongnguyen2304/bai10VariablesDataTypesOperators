function calculate(operator) {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    let result;
    switch (operator) {
        case "+" :
            result = a + b;
            break;

        case "-" :
            result = a - b;
            break;

        case "*":
            result = a * b;
            break;

        case "/":
            if (b === 0) {
                document.getElementById("result").innerHTML = "Result: Không thể chia cho 0";
                return;

            }
            result = a / b;
            break;

        default:
            document.getElementById("result").innerHTML = "Lỗi: operator = " + operator;
            return;



    }
    document.getElementById("result").innerHTML = "Result: " + result;
}