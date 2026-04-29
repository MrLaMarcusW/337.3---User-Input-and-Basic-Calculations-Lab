"use strict";

//Ask the user to enter a temperature in Celsius
let celsiusInput = prompt("Enter temperature in Celsius:");
console.log("User input for Celsius:", celsiusInput);

//Convert the input to a number
let celsius = Number(celsiusInput);
console.log("Celsius value:", celsius);
alert(`You entered: ${celsius} degrees Celsius.`);

/*Validate that the input is a valid number.  
If it is not, display an error message using alert() and terminate further execution.*/
if (isNaN(celsius)) {
    alert("Please enter a valid number for Celsius.");
};

//Convert the Celsius temperature to Farenheit using the formula: F = (C * 9/5) + 32
let farenheit = (celsius * 9/5) + 32;
console.log(`Calculated Farenheit value: ${farenheit}`);
alert(`${celsius} degrees Celsius is equal to ${farenheit} degrees Farenheit.`);

//Display the result in the console in the format: "XX degrees Celsius is equal to YY degrees Farenheit."
console.log(`${celsius} degrees Celsius is equal to ${farenheit} degrees Farenheit.`);

//Additional User Input and Calculations

//Prompt the user to see if they want to convert another temperature. If they confirm, call the tempConverter function again to repeat the process.
if (confirm("Do you want to convert another temperature?")) {
    //Ask the user to enter a temperature in Celsius
let celsiusInput = prompt("Enter temperature in Celsius:");
console.log("User input for Celsius:", celsiusInput);

//Convert the input to a number
let celsius = Number(celsiusInput);
console.log("Celsius value:", celsius);
alert(`You entered: ${celsius} degrees Celsius.`);

/*Validate that the input is a valid number.  
If it is not, display an error message using alert() and terminate further execution.*/
if (isNaN(celsius)) {
    alert("Please enter a valid number for Celsius.");
};

//Convert the Celsius temperature to Farenheit using the formula: F = (C * 9/5) + 32
let farenheit = (celsius * 9/5) + 32;
console.log(`Calculated Farenheit value: ${farenheit}`);
alert(`${celsius} degrees Celsius is equal to ${farenheit} degrees Farenheit.`);

//Display the result in the console in the format: "XX degrees Celsius is equal to YY degrees Farenheit."
console.log(`${celsius} degrees Celsius is equal to ${farenheit} degrees Farenheit.`);
}