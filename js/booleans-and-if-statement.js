// <-------------------- booleans-and-if-statement (Theory) --------------------->

/* 1. What is a boolean? 
                        👇
     A boolean is a value that represents true or false. 
     it also checks if something is true or false in a condition.
     if it's true, the computer does something. if it's false, the computer
     ignores it.

     Example:
     ========

     if(true) {
        console.log("user is an admin");
     }

     Note: This code would definitely run because we've the true boolean used in 
           the condition.
*/   

/*  2. What are truthy values?
                     👇
        truthy values is how javascript evaluates values in a boolean context.
        if it's a truthy value, javascript would execute the code.
        
       Example:
       ========

       let name = "Timothy Korea";

       if (name) {
        console.log("user provided a name");
       }

       Note: This would run because the value in the condition is a truthy value.
*/

/*  3. What are falsy values?
                     👇
       falsy values is how javascript evaluates values in a boolean context.
       if it's a falsy value, javascript wouldn't execute the code.
        
       Example:
       ========

       let name = "";

       if (name) {
        console.log("user provided a name");
       }

       Note: This wouldn't run because the value in the condition is a falsy value. 
*/

/*  4. Name all falsy values?
                     👇
       1. Null
       2. Undefined
       3. ""
       4. 0
       5. NaN
       6. false 
*/

/*  5. What does if do?
                     👇
       if execute a piece of code when the condition is true.

       Example:
       ========

       let age = 26;

       if (age >= 26) {
            console.log("You are an adult");
       }

       Note: In the condition, we're checking if age is greater than or equal
             to 26. Since age is equal to 26, the code would run.
*/

/*  6. What does else do?
                     👇
       else is the catch all statement at the end. it runs if none of the above
       is true.

       Example:
       ========

       let name = "";
       let password = 0;

       if (name) {
        console.log("Enter a name");
       }

       else if(password) {
        console.log("Enter a password");
       }

       else {
        console.log("Fill the form to join Canberra");
       }

       Note: It's only the else statement that would run. The reason is because,
             the value in the if condition is falsy one, the value in the else if
             is also a falsy one, and then the else would run if none of the above is
             true.
*/

/*  7. What does else if do?
                     👇
       else if would check for another condition if the initial condition is false.
       
       Example:
       ========

       let name = "";
       let password = 1111;

       if (name) {
        console.log("Enter a name");
       }

       else if(password) {
        console.log("Password has to be alphanumeric");
       }

       Note: The else if statement would run because the value in the if statement
             is a falsy one.
*/

/*  8. What is a condition?
                     👇
       A condition allows javascript to decide whether something is true or false
       before executing the code.

       Example:
       ========
       
       let age = 26;

       if (age >= 26) {
            console.log("You are an adult");
       }

       Note: This line of the code 👉 (age >= 26) is the condition. javascript would
             have to evaluate this and the result is a boolean. if the boolean is true,
             the code would run. if it's false, the code would be ignored.
*/

/*  9. What does ! do?
                     👇
       This reverses a boolean value. if it's true, you get false. if it's false,
       you get true.

       Example:
       ========

       let age = 26;

       if(!(age >= 26)) {
        console.log("You can drive");
       }

       Note: This code wouldn't run. The value in the condition was meant to be true but
             because of the ! logical operator, it flipped the boolean value from true to false.
*/

/*  10. What does && do?
                     👇
        && is a logical operator that checks if both sides of the statement is true.
        
        Example:
        ========

        let name = "admin";
        let password = "1234ABCD";

        if(name === "admin" && password === "1234ABCD") {
            console.log("Valid password. Click the button below.");
        }

        Note: Both sides of the statement is true therefore, the code would run.
*/

/*  11. What does || do?
                     👇
        This is a logical operator that checks if one side of the statement is true
        and would do something.

        Example:
        ========

        let name = "admin";
        let password = "1234ABCD";

        if(name === "admin" || password === "") {
            console.log("Valid password. Click the button below.");
        }

        Note: The code would run because one of the sides is true.
*/

/*  12. What is short circuiting?
                     👇
        short circuiting is javascript way of saying i already know the answer,
        so i don't need to check the other side.
        it's mostly used for && and ||.

        Example:
        ========

        let name = "admin";
        let password = "1234ABCD";

        if(name === "" && password === "1234ABCD") {
            console.log("Valid password. Click the button below.");
        }

        Note: Immediately javascript sees false, it's gonna short circuit. it won't 
              bother checking the other side.
*/

/*  13. Difference between == and ===?
                     👇
        The equal sign checks for just value and allows coercion.
        The strict equal sign checks for value and datatype, and doesn't allow coercion.
        
        Example:
        ========

        5 == "5"     OUTPUT: true

        5 === "5"    OUTPUT: false

        Note: The equal sign result was true because it only checked for value and not datatype.
              For the strict equal sign, the result was false because it checked for datatype 
              and value.
*/

/*  14. Difference between != and !==?
                     👇
        The not equal sign checks for just value and allows coercion.
        The strict not equal sign checks for value and datatype, and doesn't allow coercion. 

        Example:
        ========

        5 != "5"     OUTPUT: false

        5 !== "5"    OUTPUT: true
*/

/*  15. What is a ternary operator?
                     👇
        A ternary operator is a short way of writing a simple if....else statement.
        it's made up of three parts that's why it's called the ternary operator.
        
        Example:
        ========

        let age = 26;

        age >= 26 ? console.log("You can drive 🙂") : console.log("You can't drive 😞");

*/

/*  16. What is nesting?
                     👇
        nesting is having something inside another thing.
        
        Example:
        ========

        let age = 26;
        let userId = true;

        if(age >= 26) {
            if(userId) {
                console.log("user provided an id");
            }

            else {
                console.log("user needs to provide an id"); 
            }
        }

        else {
            console.log("You need to be at least 26")
        }
*/

/*  17. What is boolean coercion?
                     👇
        This is when javascript converts a value into a boolean so it can make
        decision.

        Example:
        ========

        let name = "Timothy korea";

        if(name) {
            console.log("user provided a name");
        }

        Note: Javascript would convert the value in the condition into a boolean, 
              and since it's a truthy value, javascript would execute the code.
*/


// <-------------------- Javascript-booleans-and-if-statement (Pratical) -------------------->

/*
    Question 1:
    
    Create a function isPositive(num) that returns true if the number is greater 
    than 0 and false otherwise.

    isPositive(5) => true
    isPositive(-3) => false
    isPositive(0) => false
*/

 function isPositive(num){
       if(num > 0) {
         return true;
       }

       else {
        return false;
       }
    }

    console.log(isPositive(5));
    console.log(isPositive(-3));
    console.log(isPositive(0));


/*
    Question 2:
    
    Create a function isNegative(num) that returns true if the number is 
    less than 0 and false otherwise.

    isNegative(-5) => true
    isNegative(10) => false
    isNegative(0) => false
*/

 function isNegative(num){
       if(num < 0) {
         return true;
       }

       else {
        return false;
       }
    }

    console.log(isNegative(-5));
    console.log(isNegative(10));
    console.log(isNegative(0));


/*
    Question 3:
    
    Create a function isZero(num) that returns true if the number is 
    0 and false otherwise.

    isZero(0) => true
    isZero(5) => false
    isZero(-1) => false
*/

 function isZero(num){
       if(num === 0) {
         return true;
       }

       else {
        return false;
       }
    }

    console.log(isZero(0));
    console.log(isZero(5));
    console.log(isZero(-1));


/*
    Question 4:
    
    Create a function isEven(num) that returns true if the number is 
    even and false otherwise.

    isEven(4) => true
    isEven(7) => false
    isEven(0) => true
*/    

 function isEven(num){
       if(num % 2 === 0) {
         return true;
       }

       else {
        return false;
       }
    }

    console.log(isEven(4));
    console.log(isEven(7));
    console.log(isEven(0));


/*
    Question 5:
    
    Create a function canVote(age) that returns true if the age is 
    18 or older.

    canVote(18) => true
    canVote(17) => false
    canVote(30) => true
*/        

 function canVote(age){
       if(age >= 18) {
         return true;
       }

       else {
        return false;
       }
    }

    console.log(canVote(18));
    console.log(canVote(17));
    console.log(canVote(30));


/*
    Question 6:
    
    Create a function getLargerNumber(num1, num2) that returns 
    the larger number.

    getLargerNumber(10, 20) => 20
    getLargerNumber(5, 2) => 5
    getLargerNumber(7, 7) => 7
*/     

function getLargerNumber(num1, num2) {
    if(num1 > num2){
        return num1;
    }

    else {
        return num2;
    }
}

console.log(getLargerNumber(10, 20));
console.log(getLargerNumber(5, 2));
console.log(getLargerNumber(7, 7));


/*
    Question 7:
    
    Create a function getGrade(score) that returns 
    a letter grade.

    90 - 100 => "A"
    80 - 89 => "B"
    70 - 79 => "C"
    60 - 69 => "D"
    Below 60 => "F"

    getGrade(95) => "A"
    getGrade(72) => "C"
    getGrade(45) => "F"
*/     

function getGrade(score) {
    if (score >= 90) {
        return "A";
    }

    else if (score >= 80 && score <= 89){
        return "B";
    }

    else if (score >= 70 && score <= 79){
        return "C";
    }

    else if ( score >= 60 && score <= 69) {
        return "D";
    }

    else {
        return "F";
    }
}

console.log(getGrade(95));
console.log(getGrade(72));
console.log(getGrade(45));


/*
    Question 8:
    
    Create a function isPasswordValid(password) that returns 
    true if the password length is at least 8 characters.

    isPasswordValid("secret12") => true
    isPasswordValid("hello") => false
    isPasswordValid("javascript") => true
*/     

function isPasswordValid(password){
    if(password.length >= 8){
        return true;
    }

    else {
        return false;
    }
}

console.log(isPasswordValid("secret12"));
console.log(isPasswordValid("hello"));
console.log(isPasswordValid("javascript"));


/*
    Question 9:
    
    Create a function isLeapYear(year) that returns 
    true if the year is a leap year.

    isLeapYear(2024) => true
    isLeapYear(2025) => false
    isLeapYear(2000) => true
*/     

function isLeapYear(year) {
    if(year % 4 === 0) {
        return true;
    }

    else {
        return false;
    }
}

console.log(isLeapYear(2024));
console.log(isLeapYear(2025));
console.log(isLeapYear(2000));


/*
    Question 10:
    
    Create a function getAccessLevel(role) that returns 
    a message based on the role.

    'admin' => "Full Access"
    'editor' => "Edit Access"
    'viewer' => "View Access"
    
    getAccessLevel('admin') => "Full Access"
    getAccessLevel('viewer') => "View Access"
*/     

function getAccessLevel(role){
    if(role === "admin"){
        return "Full Access";
    }

    else if(role === "editor") {
        return "Edit Access";
    }

    else{
        return "View Access";
    }
}

console.log(getAccessLevel('admin'));
console.log(getAccessLevel('viewer'));


/*
    Question 11:
    
    Create a function isBetween(num, min, max) that returns 
    true if num is between min and max inclusive.
    
    isBetween(5, 1, 10) => true
    isBetween(15, 1, 10) => false
    isBetween(10, 1, 10) => true
*/     

function isBetween(num, min, max){
    if(num >= min && num <= max){
        return true;
    }

    else {
        return false;
    }
}

console.log(isBetween(5, 1, 10));
console.log(isBetween(15, 1, 10));
console.log(isBetween(10, 1, 10));


/*
    Question 12:
    
    Create a function getTemperatureStatus(temp) that
    returns:
    
    Below 15 => 'Cold'
    15 - 25 => 'Warm'
    Above 25 => 'Hot'

    getTemperatureStatus(10) => "Cold"
    getTemperatureStatus(20) => "Warm"
    getTemperatureStatus(30) => "Hot"
*/     

function getTemperatureStatus(temp){
    if(temp < 15) {
        return "Cold";
    }

    else if(temp >= 15 && temp <= 25) {
        return "Warm";
    }

    else {
        return "Hot";
    }
}

console.log(getTemperatureStatus(10));
console.log(getTemperatureStatus(20));
console.log(getTemperatureStatus(30));


/*
    Question 13:
    
    Create a function canDrive(age, hasLicense) that
    returns true only if the person is at least 18 and 
    has a license.
    

    canDrive(20, true) => true
    canDrive(20, false) => false
    canDrive(16, true) => false
*/     

function canDrive(age, hasLicense) {
    if(age >= 18 && hasLicense === true){
        return true;
    }

    else {
        return false;
    }
}

console.log(canDrive(20, true));
console.log(canDrive(20, false));
console.log(canDrive(16, true));


/*
    Question 14:
    
    Create a function isWeekend(day) that
    returns true if the day is Saturday or Sunday.

    isWeekend('Saturday') => true
    isWeekend('Sunday') => true
    isWeekend('Monday') => false
*/     

function isWeekend(day) {
    if (day === "Saturday" || day === "Sunday"){
        return true;
    }

    else {
        return false;
    }
}

console.log(isWeekend('Saturday'));
console.log(isWeekend('Sunday'));
console.log(isWeekend('Monday'));


/*
    Question 15:
    
    Create a function getShippingCost(total) that
    returns:

    'Free Shipping' if total >= 100
    'Shipping Required' otherwise

    getShippingCost(150) => "Free Shipping"
    getShippingCost(99) => "Shipping Required"
    getShippingCost(100) => "Free Shipping"
*/  

function getShippingCost(total) {
    if (total >= 100) {
        return "Free Shipping";
    }

    else{
        return "Shipping Required";
    }
}

console.log(getShippingCost(150));
console.log(getShippingCost(99));
console.log(getShippingCost(100));


/*
    Question 16:
    
    Create a function login(username, password) that
    returns:

    'Login Successful'
           or
    'Invalid Credentials'

    Assume:

    username = 'admin'
    password = '1234'

    login('admin', '1234') => "Login Successful"
    login('admin', '1111') => "invalid Credentials"
*/  


function login(username, password){
    if(username === "admin" && password === "1234"){
        return "Login Successful"
    }

    else {
        return "Invalid Credentials";
    }
}

console.log(login('admin', '1234'));
console.log(login('admin', '1111'));


/*
    Question 17:
    
    Create a function getTicketPrice(age) that
    returns:

    Age under 12 => 5
    Age 12 - 59 => 10
    Age 60 and above => 7

    getTicketPrice(8) => 5
    getTicketPrice(25) => 10
    getTicketPrice(65) => 7
*/    

function getTicketPrice(age){
    if(age < 12){
        return 5;
    }

    else if(age >= 12 && age <= 59) {
        return 10;
    }

    else {
        return 7;
    }
}

console.log(getTicketPrice(8));
console.log(getTicketPrice(25));
console.log(getTicketPrice(65));


/*
    Question 18:
    
    Create a function isEligibleForDiscount(age, isStudent) that
    returns true if the person is either 60+ years old OR a student.

    isEligibleForDiscount(65, false) => true
    isEligibleForDiscount(25, true) => true
    isEligibleForDiscount(25, false) => false
*/    

function isEligibleForDiscount(age, isStudent){
    if(age > 60 || isStudent === true){
        return true;
    }

    else {
        return false;
    }
}

console.log(isEligibleForDiscount(65, false));
console.log(isEligibleForDiscount(25, true));
console.log(isEligibleForDiscount(25, false));


/*
    Question 19:
    
    Create a function getTrafficLightAction(color) that
    returns:

    'red' => 'Stop'
    'yellow' => 'Slow Down'
    'green' => 'Go'

    getTrafficLightAction('red') => 'Stop'
    getTrafficLightAction('yellow') => 'Slow Down'
    getTrafficLightAction('green') => 'Go'
*/    

function getTrafficLightAction(color) {
    if(color === "red"){
        return "Stop";
    }

    else if(color === "yellow") {
        return "Slow Down";
    }

    else if(color === "green") {
        return "Go";
    }
}

console.log(getTrafficLightAction('red'));
console.log(getTrafficLightAction('yellow'));
console.log(getTrafficLightAction('green'));


/*
    Question 20:
    
    Create a function rockPaperScissors(player1, player2) that
    returns the winner.


    rockPaperScissors('rock', 'scissors') => 'Player 1 Wins'
    rockPaperScissors('paper', 'rock') => 'Player 1 Wins'
    rockPaperScissors('rock', 'rock') => 'Draw'
*/    

function rockPaperScissors(player1, player2){
    if (player1 === "rock" && player2 === "scissors"){
        return "Player 1 Wins";
    }

    else if (player1 === "paper" && player2 === "rock"){
        return "Player 1 Wins";
    }

    else if (player1 === "rock" && player2 === "rock"){
        return 'Draw';
    }
}

console.log(rockPaperScissors('rock', 'scissors'));
console.log(rockPaperScissors('paper', 'rock'));
console.log(rockPaperScissors('rock', 'rock'));
