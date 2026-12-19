
function checkEligibility() {

    const age = Number(document.getElementById("age").value);

    if (age >= 18 && age<= 100) {
        document.getElementById("result").innerHTML =
            "Eligible to apply Vote";
    }
    else if(age >= 0 && age<= 17) {
        document.getElementById("result").innerHTML =
            "Not Eligible to apply Vote";
    }

    else
        {
        document.getElementById("result").innerHTML =
            "In Valid Age";
    }

}
