let input_number = prompt("Enter your number to check your grade in one subject.")

if (input_number === null || input_number.trim() === "") {  // trim() method removes whitespace
    alert("Please enter your Marks.")
} else {
    input_number = Number(input_number)
    if (input_number > 100){
    alert("Marks cannot be entered greater than 100.")
    }else if (input_number > 90){
        alert("Grade: A+")
    }else if (input_number > 80){
        alert("Grade: A")
    }else if (input_number > 70){
        alert("Grade: B")
    }else if (input_number > 60){
        alert("Grade: C")
    }else if (input_number > 50){
        alert("Grade: D")
    }else{
        alert("Grade: F(Fail)")
    }
}
