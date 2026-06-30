// <-------------------- Javascript-numbers-and-maths (Theory) --------------------->

/* 1. Difference between integer and float?
                  👇
      An integer is a number whithout a decimal point.

      Example: 2, 3, 5, 5.0(The value of this is still 5 so it's not a float), -5;

      A float is a number with decimal point. 

      Example: 2.5, 5.5, 0.2, -3.5;

      Something nice to know:
      Integers are used for counts, and then floats are used for measurement.
*/

/* 2. What is NaN?
                  👇
      NaN is an invalid numerical value.

      Example:
      ========

      0/0 = NaN;

      2 * "Timothy korea" = NaN;

      console.log(number("Rackel")) = NaN;
*/

/* 3. How do you round a number?
                  👇
      Javascript has different ways of rounding a number.

      Let's say i was gonna round a number using Math.round()

      Math.round(4.5) = 5;
      Math.round(4.4) = 4;
*/

/* 4. What does Math.floor() do?
                  👇
      Math.floor() explained in my way simply means always go down to the floor.

      Example:
      ========

      Math.floor(4.5) = 4;
      Math.floor(9.9) = 9;
*/

/* 5. What does Math.ceil() do?
                  👇
      Math.ceil() explained in my way simply means always go up to the ceiling.

      Example:
      ========

      Math.floor(4.5) = 5;
      Math.floor(9.9) = 10;
*/

/* 6. What does Math.round() do?
                  👇
      Math.round() would round a number to the nearest whole number.

      Example:
      ========

      Math.round(9.5) = 10;
      Math.round(2.2) = 2;
*/

/* 7. What does Math.random() return?
                  👇
      Math.random() would return a number >= 0 but less than 1;

      Example:
      ========

      Math.random() = 0.73;
*/

/* 8. Generate a number between 1-10.
                  👇
      let number = Math.floor(Math.random() * 10) + 1;
      console.log(number);                             
*/

/* 9. What is infinity?
                  👇
      Infinity is a value larger than any number.

      Example:
      ========
      
      20/0 = infinity;

      -10 / 0 = infinity;

      Note:

      infinity - infinity = NaN;
      infinity * 0 = NaN;
      infinity + 2 = NaN;
      typeof infinity = "number";
*/

/* 10. What is parseInt()?
                  👇
       parseInt() extracts an integer from a string. 
       it reads from left to the right.
       
       Example:
       ========

       parseInt("123");

       // output = 123;

       parseInt("3.45");

       //output = 3;

       parseInt("abc123");
       
       //output = NaN;
*/

/* 11. What is parseFloat()?
                  👇
       parseFloat() is a function that would extract
       a float from a string.
       
       Example:
       ========

       parseFloat("2.34");

       //output = 2.34;

       parseFloat("abc2.54");
       
       //output = NaN;

       Note: it reads from the left to the right.
*/

/* 12. What does Number() do?
                  👇
       The Number() function would convert a value to a number.
       
       Example:
       ========

       let age = Number("123");
       console.log(age); 

       //output = 123;
*/

/* 13. What is exponentiation?
                 👇
       This is just a fancy word for javascript
       raising a number to the power of some number.
       In javascript, the exponent operator is used for that.
       
       Example:
       ========

       2 ** 3;  //output = 8;

       This is the same as saying 2 raised to the power
       of 3. 
       
       Note: The base is 2 and the exponent is 3. 
             The exponent determines the number of times
             the base would be multiplied by itself.
*/

/* 14. What is the modulus operator?
                 👇
       This checks for the number of times a
       number can fit in another number and would
       output the remainder.  
       
       Example:
       ========

       18 % 2 = 0;

       2 % 18 = 2;

       -2 % 5 = -2;

       10 % -2 = 0;


       Note: if the left operand is lesser than the right operand,
             then javascript would output the left operand.

             For negative operands, javascript would make use of the 
             left operand to determine the sign of the output.
*/

/* 15. What is Number.isNaN()?
                  👇
       Number.isNaN() would check if a value is already NaN.
       
       Example:
       ========
    
       Number.isNaN('123') = false;
       Number.isNaN("Timothy") = false;
       Number.isNaN(NaN) = true;
*/

/* 16. What does toFixed() do?
                  👇
       toFixed() would round a number to a specific decimal place.
       
       Example:
       ========

       let number = 3.99445;

       console.log(number.toFixed(2));

       //output = "3.99";

       Note: tofixed() would have the number in strings. 
             to convert to number, make use of the number();
*/

/* 17. Difference between + and +=?
                  👇
       The addition operator(+) is used to add values together.
       
       Example:
       ========

       2 + 3 = 5;
       7 + 13 = 20;

       The addition assignment operator would take the current value
       add a value to it and then save it back in the variable.

       Example:
       ========

       let x = "Tim";

       x += "othy"; // 
       console.log(x);

       x = "Timothy";

*/

/* 18. What is operator precedence?
                  👇
       Operator precedence is the order javascript follows to evaluate an expression.
    
       A short cut i used in memorizing this was 'PEMDAS'

    ** parenthesis
       exponents
       multiplication
       division
       addition 
       subtraction **


       Example:
       ========

       + 12 / 2 + (6 * 4) ;
       //output = 30;

       javascript would work on the bracket first,
       then we have the division, and then addition.
*/

/* 19. What is mathematical expression?
                  👇
       Mathemical expression is a piece of maths that produces a value.
       
       Example:
       ========

       5 + 5 = 10;

       let age = 3;

       age * 4 = 12;
*/






// <-------------------- Javascript-numbers-and-maths (Pratical) -------------------->

/*
    Question 1:
    
    Create a function sumUpTo(n) that returns the sum of all numbers from 1 to n.

    sumUpTo(5) => 15
    sumUpTo(10) => 55
    sumUpTo(1) => 1
*/

    function sumUpTo(n){
       return n * (n + 1) / 2;
    }

    console.log(sumUpTo(5));
    console.log(sumUpTo(10));
    console.log(sumUpTo(1));


/*
    Question 2:
    
    Create a function factorial(n) that returns the factorial of a number.

    factorial(5) => 120
    factorial(4) => 24
    factorial(1) => 1
*/

    function factorial(n){
        let result = 1; 
        
        for(let i = 1; i <= n; i++){
            result *= i;
        }

        return result;
    }

    console.log(factorial(5));
    console.log(factorial(4));
    console.log(factorial(1));    


/*
    Question 3:
    
    Create a function squareRoot(num) that returns the square root of a number.

    squareRoot(25) => 5
    squareRoot(81) => 9
    squareRoot(100) => 10
*/

    function squareRoot(num){
       return Math.sqrt(num);
    }

    console.log(squareRoot(25));
    console.log(squareRoot(81));
    console.log(squareRoot(100));    


/*
    Question 4:
    
    Create a function power(base, exponent) that raises a number to a power.

    power(2, 3) => 8
    power(5, 2) => 25
    power(10, 0) => 1
*/

    function power(base, exponent){
       return base ** exponent;
    }

    console.log(power(2, 3));
    console.log(power(5, 2));
    console.log(power(10, 0));    


/*
    Question 5:
    
    Create a function average(num1, num2, num3) that returns the average of three numbers.

    average(10, 20, 30) => 20
    average(5, 5, 5) => 5
    average(1, 2, 3) => 2
*/

    function average(num1, num2, num3){
       const addition = num1 + num2 + num3;

       return addition / 3;
    }

    console.log(average(10, 20, 30));
    console.log(average(5, 5, 5));
    console.log(average(1, 2, 3));        


/*
    Question 6:
    
    Create a function getMax(num1, num2, num3) that returns the largest number.

    getMax(5, 10, 3) => 10
    getMax(20, 7, 15) => 20
    getMax(1, 2, 3) => 3
*/

    function getMax(num1, num2, num3){
       return Math.max(num1, num2, num3);
    }

    console.log(getMax(5, 10, 3));
    console.log(getMax(20, 7, 15));
    console.log(getMax(1, 2, 3));            


/*
    Question 7:
    
    Create a function getMin(num1, num2, num3) that returns the smallest number.

    getMin(5, 10, 3) => 3
    getMin(20, 7, 15) => 7
    getMin(1, 2, 3) => 1
*/

    function getMin(num1, num2, num3){
       return Math.min(num1, num2, num3);
    }

    console.log(getMin(5, 10, 3));
    console.log(getMin(20, 7, 15));
    console.log(getMin(1, 2, 3));            


/*
    Question 8:
    
    Create a function isPrime(num) that returns true if the 
    number is prime and false otherwise.

    isPrime(7) => true
    isPrime(10) => false
    isPrime(13) => true
*/

    function isPrime(num){
       if(num % 2 === 0 || num % 3 === 0) {
            return false;
       }

       else {
            return true;
       }
    }

    console.log(isPrime(7));
    console.log(isPrime(10));
    console.log(isPrime(13)); 
    console.log(isPrime(9));               


/*
    Question 9:
    
    Create a function countDigits(num) that returns the number 
    of digits in a positive integer.

    countDigits(123) => 3
    countDigits(7) => 1
    countDigits(10000) => 5
    countDigits(-2026) => 4
*/
    function countDigits(num) {
        return Math.abs(num).toString().length;
    }

    console.log(countDigits(123));
    console.log(countDigits(7));
    console.log(countDigits(10000)); 
    console.log(countDigits(-2026)); 


/*
    Question 10:
    
    Create a function reverseNumber(num) that returns the digit reversed.

    reverseNumber(123) => 321
    reverseNumber(405) => 504
    reverseNumber(7) => 7
*/
    function reverseNumber(num) {
        return num.toString().split("").reverse().join("");
    }
    
    console.log(reverseNumber(123));
    console.log(reverseNumber(405));
    console.log(reverseNumber(7)); 


/*
    Question 11:
    
    Create a function ispalindromeNumber(num) that returns true 
    if the number reads the same forwards and backwards.


    ispalindromeNumber(121) => true
    ispalindromeNumber(123) => false
    ispalindromeNumber(9009) => true
*/
    function ispalindromeNumber(num) {
        let reversedNum = num.toString().split("").reverse().join("");

        if (Number(reversedNum) === num) {
            return true;
        }

        else {
            return false;
        }
    }
    
    console.log(ispalindromeNumber(121));
    console.log(ispalindromeNumber(123));
    console.log(ispalindromeNumber(9009)); 


/*
    Question 12:
    
    Create a function getRandomInRange(min, max) that returns 
    a random whole number between min and max inclusive.


    getRandomInRange(1, 10) => any number from 1 - 10
    getRandomInRange(50, 100) => any number from 50 to 100
*/
    function getRandomInRange(min, max) {
        let randomNumber = Math.floor(Math.random() * (max-min) + 1) + min;

        return randomNumber;
    }
    
    console.log(getRandomInRange(1, 10));
    console.log(getRandomInRange(50, 100)); 


/*
    Question 13:
    
    Create a function calculateAreaOfRectangle(length, width) that returns the area.

    calculateAreaOfRectangle(10, 5) => 50
    calculateAreaOfRectangle(7, 3) => 21
    calculateAreaOfRectangle(4, 4) => 16
*/
    function calculateAreaOfRectangle(length, width) {
       return length * width;
    }
    
    console.log(calculateAreaOfRectangle(10, 5));
    console.log(calculateAreaOfRectangle(7, 3)); 
    console.log(calculateAreaOfRectangle(4, 4)); 


/*
    Question 14:
    
    Create a function calculateAreaOfCircle(radius) that returns the area.

    Use:
    π ~ 3.14

    calculateAreaOfCircle(1) => 3.14
    calculateAreaOfCircle(2) => 12.56
    calculateAreaOfCircle(3) => 28.26
*/
    function calculateAreaOfCircle(radius) {
       let pie = 3.14;

       return (pie * radius) ** 2;
    }
    
    console.log(calculateAreaOfCircle(1));
    console.log(calculateAreaOfCircle(2)); 
    console.log(calculateAreaOfCircle(3)); 


/*
    Question 15:
    
    Create a function calculatePerimeterOfRectangle(length, width) that returns the perimeter.

    calculatePerimeterOfRectangle(10, 5) => 30
    calculatePerimeterOfRectangle(7, 3) => 20
    calculatePerimeterOfRectangle(4, 4) => 16
*/
    function calculatePerimeterOfRectangle(length, width) {
       let perimeter = (length + width) * 2;
       
       return perimeter;
    }
    
    console.log(calculatePerimeterOfRectangle(10, 5));
    console.log(calculatePerimeterOfRectangle(7, 3)); 
    console.log(calculatePerimeterOfRectangle(4, 4));   
    
    
/*
    Question 16:
    
    Create a function fibonacci(n) that returns the nth fibonacci number.

    fibonacci(1) => 1
    fibonacci(2) => 1
    fibonacci(6) => 8
*/
    function fibonacci(n) {
        if(n === 0) {
            return 0;
        }

        if(n === 1) {
            return 1;
        }

        return fibonacci(n - 1) + fibonacci(n - 2);
    }
    
    console.log(fibonacci(1));
    console.log(fibonacci(2)); 
    console.log(fibonacci(6));       


/*
    Question 17:
    
    Create a function isPerfectSquare(num) that returns true if the
    number is a perfect square.

    isPerfectSquare(25) => true
    isPerfectSquare(20) => false
    isPerfectSquare(81) => true
*/
    function isPerfectSquare(num) {
        let squareRoot = Math.sqrt(num);

        if(squareRoot * squareRoot === num){
            return true;
        }

        else {
            return false;
        }
    }
    
    console.log(isPerfectSquare(25));
    console.log(isPerfectSquare(20)); 
    console.log(isPerfectSquare(81)); 
    
    
/*
    Question 18:
    
    Create a function calculatePercentage(part, total) that returns the
    percentage.

    calculatePercentage(20, 100) => 20
    calculatePercentage(50, 200) => 25
    calculatePercentage(15, 60) => 25
*/
    function calculatePercentage(part, total) {
        let percentage = (part / total) * 100;

        return percentage;
    }
    
    console.log(calculatePercentage(20, 100));
    console.log(calculatePercentage(50, 200)); 
    console.log(calculatePercentage(15, 60)); 
    
    
 /*
    Question 19:
    
    Create a function convertTemperature(value, from, to) that converts
    temperature between Celsius and Fahrenheit.

    convertTemperature("0", "C", "F") => 32
    convertTemperature(32, "F", "C") => 0
    convertTemperature(100, "C", "F") => 212
*/
    function convertTemperature(value, from, to) {
        let fahrenheit = (9 / 5 * value) + 32;
        let celsius = (value - 32) * 5 / 9;

        if(from === "C" && to === "F"){
            return fahrenheit;
        }

        else if(from === "F" && to === "C") {
            return celsius;
        }
    }
    
    console.log(convertTemperature("0", "C", "F"));
    console.log(convertTemperature(32, "F", "C")); 
    console.log(convertTemperature(100, "C", "F"));
    
    
/*
    Question 20:
    
    Create a function calculateCompoundInterest(principal, rate, years) 
    that returns the final amount.

    formula:
        principal * (1 + rate / 100) ** years;

    calculateCompoundInterest(1000, 10, 2) => 1210
    calculateCompoundInterest(500, 5, 1) => 525
    calculateCompoundInterest(2000, 20, 2) => 2880
*/
    function calculateCompoundInterest(principal, rate, years) {
       return Math.trunc(principal * (1 + rate / 100) ** years);
    }
    
    console.log(calculateCompoundInterest(1000, 10, 2));
    console.log(calculateCompoundInterest(500, 5, 1)); 
    console.log(calculateCompoundInterest(2000, 20, 2)); 