var minage = 18;
var maxWarnings = 2;
var allow = true;

var name = prompt("Enter Your Name");
var age = prompt("Enter Your Age");

if (age < minage) {
    alert("Sorry! Minimum age is 18.");
    allow = false;
}
else if (age >= minage) {
    alert("You passed the minimum age!");
}

if (allow) {
    var admitcard = prompt("Do you have your admit card? (yes/no)");

    if (admitcard != "yes") {
        alert("Sorry! Admit card is mandatory.");
        allow = false;
    }
    else if (admitcard == "yes") {
        alert("Great! Let's move on.");
    }
}

if (allow) {
    var fee = prompt("Is your fee paid? (yes/no)");

    if (fee != "yes") {
        alert("Sorry! You must clear your dues first.");
        allow = false;
    }
    else if (fee == "yes") {
        alert("Thank you! Moving on.");
    }
}

if (allow) {
    var late = prompt("Are you late? Enter minutes or type no");

    if (late != "no" && late > 10) {
        alert("Warning! Don't be late again!");
    }
    else if (late == "no") {
        alert("Great! Almost done.");
    }
}

if (allow) {
    var warning = prompt("How many warnings do you have? (type 0 if none)");

    if (warning > maxWarnings) {
        alert("Sorry! Entry not allowed. Warning limit exceeded.");
        allow = false;
    }
    else if (warning <= maxWarnings) {
        alert("Congrats! You can enter now!");
    }
}
