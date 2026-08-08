// <-------------------- variables (Theory) --------------------->

/* 1. What is a variable? 
                        👇
      A variable is a container that is used to store data. It could
      also be seen as a box that holds a value. 

      Example:
      ========

      let name = "Timothy korea";

      Note: let is used to declare the variable
            name is the name of the variable
            "Timothy korea is the value of the variable declared."
*/ 


/* 2. Why use variable? 
                        👇
      A variable is used so that the program can remember information,
      use the information, and also change the information if needed. 

      Example:
      ========

      let score = 19;

      console.log(score + 5);
      
      score = score * 2;

      Note: let score = 19;         Here, the value of score is saved in a variable.
            console.log(score + 5); Here, it's used.
            score = score * 2;      Here, it's changed.
*/ 


/* 3. What is variable declaration? 
                        👇
      A variable declaration is when a variable is given a
      name using the keyword const, let, or var.

      Example:
      ========

      let name;

      Note: The variable was declared by the use of the keyword let.
      
      Example 2:
      ========

      const name;

      Note: for this, the variable was declared by the use of the keyword const.
            This is gonna output a syntaxerror though because when a variable is declared
            by the keyword const, initialization has to take place. 
*/ 


/* 4. What is Initialization? 
                        👇
      Initialization is giving the first value to a variable.

      Example:
      ========

      let name = 14;

      Note: 14 is the first value of the variable.         
*/ 


/* 5. What is reassignment? 
                        👇
      reassignment is changing the value of a variable to a new value.

      Example:
      ========

      let name = 14;

      name = 28;

      Note: The first value of the variable was 14, then we reassigned the
            value of the variable to 28.          
*/ 


/* 6. Can const be reassigned? 
                        👇
      No, const cannot be reassigned. The reason is because const
      is the short for constant. When you declare a variable using the
      keyword const, you're telling javascript the variable should always 
      point to the same value, and it shouldn't change it even if you tried to.

      Example:
      ========

      const name = "Blossom";

      Note: The value of the variable can't be changed to a new value because
            we declared the variable using the keyword const.         
*/ 


/* 7. What is scope? 
                        👇
      scope is where a variable can be accessed. it also limits where a 
      variable exists.

      Example:
      ========

      let name = "Blossom";

      {
         let name = "amaris";
         console.log(name)  //OUTPUT => amaris;
      }

      console.log(name);    //OUTPUT => Blossom;

      Note: even when the variables used the same name, the output was different
            based on the scope each exist.        
*/ 


/* 8. What is block scope? 
                        👇
      block scope is a variable that is surrounded with a curly brace and can only 
      be accessed within that block.

      Example:
      ========

      {
         let name = "amaris";
         console.log(name)  //OUTPUT => amaris;
      }

      Note: if we tried to access the variable outside the curly brace, you would 
            get a referenceerror.        
*/ 


/* 9. What is function scope? 
                        👇
      function scope is a variable that is within the block of the function and
      can only be accessed there.

      Example:
      ========

      function nameOfStudent() {
         let name = "amaris";
         console.log(name) 
      }

      Note: if we tried to access the variable outside the curly brace, you would 
            get a referenceerror.        
*/ 


/* 10. What is global scope? 
                        👇
      a global scope is a variable that can accessed anywhere.

      Example:
      ========
       
      let name = "Blossom";
      console.log(name);   //OUTPUT => Blossom

      function nameOfStudent() {
         console.log(name) 
      }

      Note: if we called the function, even as the variable doesn't exist within
            the function scope, it's still gonna output the value "Blossom".     
*/ 


/* 11. What is shadowing? 
                        👇
      shadowing is when the outer scope variable name is the same as the 
      inner scope but the outer scope would be temporarily hidden until
      you're out of the inner scope.

      Example:
      ========
       
      let name = "Blossom";

      {
        let name = "Amaris";
        console.log(name);
      }

      console.log(name);

      Note: In the inner scope, the output would be "Amaris" and not "Blossom".
            For the outer scope, the output would be "Blossom" and not "Amaris".
*/ 


/* 12. What is hoisting? 
                        👇
      Hoisting is when javascript scans the code, records declaration, and then 
      execute the code.

      Example:
      ========
       
      let name = "Blossom";
      console.log(name);   

      Note: The first thing javascript would do is scan the code, and records the 
            declaration let name; just after that, it would execute the code.
            
            The behavior of const and let is different from var during hoisting.
*/ 


/* 13. What happens when accessing a variable before declaration? 
                        👇
      what happens depends on the keyword that was used to declare the variable.

      for var, you would get undefined.

      Example:
      ========

      console.log(name);
      var name = "Blossom";
         

      Note: javascript would scan the code, records the declaration.
            
           This 👉    console.log(name);
                       var name = "Blossom";


           Would become this 👉   var name;
                                  console.log(name);
                                  var name = "Blossom";  

     What is happening here is javascript has scanned the code, it also recorded the 
     declaration var name; but then the variable was used before initialization.


     Example 2:
     ========

     console.log(name);
     let name = "Blossom";

     //OUTPUT => referenceError

     Note: Javascript scanned the code, and recorded the declaration but the
           variable declared is gonna be in the TDZ(Temporal dead zone). it can't 
           be used until after initialization. it's the same behavior for variables
           declared with const too.        
*/ 


/* 14. What is temporal dead zone? 
                        👇
      this is where variables that are declared with the keyword const and let
      are kept and can't be accessed until after intialization.

      Example:
      ========
       
      console.log(name); 
      let name = "Blossom";
        

      Note: You would get a referenceError. you can't make use of the variable until
            after intialiazation.
*/ 


/* 15. When should you use const? 
                        👇
      const should be used when the value of a variable isn't gonna change.

      Example:
      ========
       
      const name = "Blossom";
        

      Note: This means name should always refer to the value "Blossom" and never change.
*/ 


/* 16. When should you use let? 
                        👇
      let should be used when the value of a variable would change.

      Example:
      ========
       
      let name = "Blossom";

      name = "Amaris";
        

      Note: We made use of let because we were gonna change the value of 
            the variable from the current one to a new one.
*/ 


/* 17. Why avoid var? 
                        👇
      var should be avoided because of its behavior and it causes confusion too 
      because it can be redeclared, and it's only function scoped.
      
      Example:
      ========

      var name = "Timothy"

      {
        var name = "corolla"
      }
  
      console.log(name);  //OUTPUT => corolla

      Note: The inner scope variable overrode the global scope variable even
            when we were outside the inner scope.
*/ 


/* 18. What is naming convention? 
                        👇
      naming convention is the rule for naming variables and function names.

      Example:
      ========
       
      camelCase => This would capitalize the first letter of every 
                   new word besides the first word.

      kebab-case => This uses lowercase and joins words together 
                    using a dash.
                   
      snake_case => This uses lowercase and joins words together
                    using an underscore.            

*/ 


/* 19. What is camelCase? 
                        👇
       camelCase is a naming convention that capitalizes the first letter of every 
       new word besides the first word.

      Example:
      ========
       
      const studentName = "Amaris";

      Note: The first letter of the new word besides the first word was capitalized.
*/ 