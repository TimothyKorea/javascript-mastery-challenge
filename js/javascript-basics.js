// <-------------------- Javascript-Basics (Theory) --------------------->

/* 1. What is javascript? 
                        👇
      Javascript is used to make the webpage interactive. 
      it's very integral to every website. it's the powerhouse of every website.
*/      

/* 2. Who created Javascript?
      Brendan Eich created Javascript in 1995 while he was working at netscape.
*/

// 3. What does console.log() do? Console.log() would output a javascript code in the console.

/* 4. Difference between let, const, and var? 
                        👇
      let is the modern way of creating a variable. it's block scoped. 
      it can't be redeclared but it can be reassigned.
      
      const is block scoped. it can't be redeclared or reassigned. it's also block scoped.

      var is an old way of creating variable. it's function scoped. 
      it can be redeclared, and it can be reassigned.     
*/  

/*  5. What is hoisting? 
                        👇
       Hoisting is just when javascript scan the code, 
       records declaration, and then execute the code.
*/

//  6. What is strict mode? This tells javascript to be stricter and catch any mistakes.

//  7. What is typeof operator? Typeof operator checks the type of a value

//  8. What is undefined? Undefined simply means a variable hasn't been assigned a value yet. 

//  9. What is null? Null is an intentional absence of a value.

//  10. Is javascript case-sensitive? Yes, javascript is case-sensitive.

/*  11. What are primitive data-types? 
        Primitive data-types are immutable. Their value can't be changed.
*/

//  12. What is a statement? A statement is an instruction that tells javascript to do something.

//  13. What is an expression? An expression is a line of code that produces a value.

//  14. What is coercion?   This is when javascript converts one datatype to another.

//  15. What is a block? A block is a group of code wrapped with a curly bracket.

//  16. What is a scope? A scope limits where a variable exists.

//  17. What is a global variable? A global variable is a variable that could be accessed anywhere. 

//  18. What is a local variable? A local variable is a variable that exists only within its block.

/*  19. What is the difference between == and === ? 
                     👇
        The equal sign checks for value,
        but the strict equal sign checks for type and value.
*/

/*  20. What is the javascript engine?
                     👇
        Javascript engine is a program that allows javascript to execute codes. 
*/
         





// <-------------------- Javascript-Basics (Pratical) -------------------->


/* Question 1
   
   Create a function greet(name) that takes a name and returns a greeting. 

   greet("Tim") => 'Hello Tim'
   greet("Sarah") => 'Hello Sarah'
   greet("john") => 'Hello John'
    
*/
           //👇

    function greet (name) {
        return `Hello ${name}`;
    }

    console.log(greet("Tim"));
    console.log(greet("Sarah"));
    console.log(greet("john"));


/* Question 2
   
   Create a function add(num1, num2) that returns the sum of two numbers.

   add(2, 3) => 5
   add(10, 5) => 15
   add(-1, 1) => 0
    
*/  
          //👇        
  
   function add(num1, num2) {
        return num1 + num2;
   } 
   
   console.log(add(2, 3));
   console.log(add(10, 5));
   console.log(add(-1, 1));


/* Question 3
   
   Create a function subtract(num1, num2) that returns the difference between two numbers.

   subtract(10, 3) => 7
   subtract(20, 5) => 15
   subtract(4, 8) => -4
    
*/  
          //👇      
    
    function subtract(num1, num2) {
        return num1 - num2;
    }      

    console.log(subtract(10, 3));
    console.log(subtract(20, 5));
    console.log(subtract(4, 8));


/* Question 4
   
   Create a function multiply(num1, num2) that returns the product of two numbers.

   multiply(2, 3) => 6
   multiply(5, 5) => 25
   multiply(-2, 4) => -8
    
*/  
          //👇          

    function multiply(num1, num2) {
        return num1 * num2;
    }      

    console.log(multiply(2, 3));
    console.log(multiply(5, 5));
    console.log(multiply(-2, 4));


/* Question 5
   
   Create a function divide(num1, num2) that returns the quotient.

   divide(10, 2) => 5
   divide(20, 4) => 5
   divide(9, 3) => 3
    
*/  
          //👇          

    function divide(num1, num2) {
        return num1 / num2;
    }      

    console.log(divide(10, 2));
    console.log(divide(20, 4));
    console.log(divide(9, 3));    


/* Question 6
   
   Create a function square(num) that returns the square of a number.

   square(2) => 4
   square(5) => 25
   square(10) => 100
    
*/  
          //👇          

    function square(num) {
        return num ** 2;
    }    

    console.log(square(2));
    console.log(square(5));
    console.log(square(10));    


/* Question 7
   
   Create a function cube(num) that returns the cube of a number.

   cube(2) => 8
   cube(3) => 27
   cube(4) => 64
    
*/  
          //👇          

    function cube(num) {
        return num ** 3;
    }    

    console.log(cube(2));
    console.log(cube(3));
    console.log(cube(4));   


/* Question 8
   
   Create a function isEven(num) that returns true if the number is even and false otherwise.

   isEven(4) => true
   isEven(7) => false
   isEven(0) => true
    
*/  
          //👇          

    function isEven(num) {

        if (num % 2 === 0){
            return true;
        }

        else {
            return false;
        }
    }    

    console.log(isEven(4));
    console.log(isEven(7));
    console.log(isEven(0));   


/* Question 9
   
   Create a function isOdd(num) that returns true if the number is odd and false otherwise.

   isOdd(5) => true
   isOdd(8) => false
   isOdd(1) => true
    
*/  
          //👇          

    function isOdd(num) {

        if (num % 2 !== 0){
            return true;
        }

        else {
            return false;
        }
    }    

    console.log(isOdd(5));
    console.log(isOdd(8));
    console.log(isOdd(1));       


/* Question 10
   
   Create a function getLarger(num1, num2) that returns the larger of two numbers.

   getLarger(5, 10) => 10
   getLarger(20, 3) => 20
   getLarger(7, 7) => 7
    
*/  
          //👇          

    function getLarger(num1, num2) {

        if (num1 > num2){
            return num1;
        }

        else {
            return num2;
        }
    }    

    console.log(getLarger(5, 10));
    console.log(getLarger(20, 3));
    console.log(getLarger(7, 7));       


/* Question 11
   
   Create a function getSmaller(num1, num2) that returns the smaller of two numbers.

   getSmaller(5, 10) => 5
   getSmaller(20, 3) => 3
   getSmaller(7, 7) => 7
    
*/  
          //👇          

    function getSmaller(num1, num2) {

        if (num1 < num2){
            return num1;
        }

        else {
            return num2;
        }
    }    

    console.log(getSmaller(5, 10));
    console.log(getSmaller(20, 3));
    console.log(getSmaller(7, 7));     


/* Question 12
   
   Create a function convertMinutesToSeconds(minutes) that converts minutes to seconds.

   convertMinutesToSeconds(1) => 60
   convertMinutesToSeconds(5) => 300
   convertMinutesToSeconds(10) => 600
    
*/  
          //👇          

    function convertMinutesToSeconds(minutes) {
        return minutes * 60;
    }    

    console.log(convertMinutesToSeconds(1));
    console.log(convertMinutesToSeconds(5));
    console.log(convertMinutesToSeconds(10));


/* Question 13
   
   Create a function convertHoursToMinutes(hours) that converts hours to minutes.

   convertHoursToMinutes(1) => 60
   convertHoursToMinutes(2) => 120
   convertHoursToMinutes(5) => 300
    
*/  
          //👇          

    function convertHoursToMinutes(hours) {
        return hours * 60;
    }    

    console.log(convertHoursToMinutes(1));
    console.log(convertHoursToMinutes(2));
    console.log(convertHoursToMinutes(5));


/* Question 14
   
   Create a function getRemainder(num1, num2) that returns
   the remainder when num1 is divided by num2.

   getRemainder(10, 3) => 1
   getRemainder(20, 5) => 0
   getRemainder(7, 4) => 3
    
*/  
          //👇          

    function getRemainder(num1, num2) {
        return num1 % num2;
    }    

    console.log(getRemainder(10, 3));
    console.log(getRemainder(20, 5));
    console.log(getRemainder(7, 4));    


/* Question 15
   
   Create a function getType(value) that returns the data type of a value.

   getType('hello') => 'string'
   getType(5) => 'number'
   getType(true) => boolean
    
*/  
          //👇          

    function getType(value) {
        return typeof value;
    }    

    console.log(getType('hello'));
    console.log(getType(5));
    console.log(getType(true));    
    

/* Question 16
   
   Create a function isPositive(num) that returns true 
   if the number is greater than 0 and false otherwise.

   isPositive(5) => true
   isPositive(-3) => false
   isPositive(0) => false
    
*/  
          //👇          

    function isPositive(num) {

        if(num > 0){
            return true;
        }

        else {
            return false;
        }
    }    

    console.log(isPositive(5));
    console.log(isPositive(-3));
    console.log(isPositive(0));    


/* Question 17
   
   Create a function isNegative(num) that returns true if the 
   number is less than 0 and false otherwise.

   isNegative(-5) => true
   isNegative(10) => false
   isNegative(0) => false
    
*/  
          //👇          

    function isNegative(num) {
        
        if(num < 0){
            return true;
        }

        else {
            return false;
        }
    }    

    console.log(isNegative(-5));
    console.log(isNegative(10));
    console.log(isNegative(0));        


/* Question 18
   
   Create a function getAbsoluteValue(num) that returns the positive version of a number.

   getAbsoluteValue(-10) => 10
   getAbsoluteValue(7) => 7
   getAbsoluteValue(-3) => 3
    
*/  
          //👇          

    function getAbsoluteValue(num) {
        if(num < 0){
            return -num;
        }

        else {
            return num;
        }
    }    

    console.log( getAbsoluteValue(-10));
    console.log(getAbsoluteValue(7));
    console.log(getAbsoluteValue(-3));        



/* Question 19
   
   Create a function calculateAge(birthYear, currentYear) that returns a person's age. 

   calculateAge(2000, 2025) => 25
   calculateAge(1990, 2025) => 35
   calculateAge(2010, 2025) => 15
    
*/  
          //👇  

    function calculateAge(birthYear, currentYear) {
        return currentYear - birthYear;
    }    

   console.log(calculateAge(2000, 2025)); 
   console.log(calculateAge(1990, 2025));
   console.log(calculateAge(2010, 2025));


/* Question 20
   
   Create a function convertLength(length, from, to) that takes
   a number and a unit ('km' or 'miles') and converts the length 
   to another unit.

   Note: 1 mile = 1.6 km;

   convertLength(50, 'miles', 'km') => '80 km'
   convertLength(32, 'km', 'miles') => '20 miles'
   convertLength(50,  'km', 'km') => '50 km'
    
*/  
          //👇  

   function convertLength(length, from, to){
        let milesToKm = length * 1.6;
        let kmToMiles = length / 1.6;
        let kmToKm = length; 

        if(from === 'miles' && to === 'km'){
            return `${milesToKm} km`;
        }

        else if(from === 'km' && to === 'miles'){
            return `${kmToMiles} miles`;
        }

        else {
            return `${kmToKm} km`;
        }
   }  

   console.log(convertLength(50, 'miles', 'km'));
   console.log(convertLength(32, 'km', 'miles'));
   console.log(convertLength(50,  'km', 'km'));