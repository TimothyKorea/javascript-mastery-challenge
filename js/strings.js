// <-------------------- Strings (Theory) --------------------->

/* 1. What is a string? 
                        👇
      A string is a character wrapped in a quote. it could 
      be a single or double quote. 

      Example:
      ========

      let name = "Timothy korea";

      The value of name is a string.

      Note: The string is not the quote, the string is the 
            character in the quote. 
*/ 


/* 2. Single vs double quotes? 
                        👇
      They are both string literals and are used for 
      creating strings.

      The double quote is mostly used for convenience. 

      Example:
      ========
      
      const name = "I'm Timothy."

      Note: if we were gonna make use of a single quote for 
            the value of the variable i.e 'I'm Timothy'
            javascript would assume the string ended at
            'I' and then seeing some other quote at the end
            would casue javascript to output a syntax error.  
*/


/* 3. What are template literals? 
                        👇
      Template literals are strings that are enclosed in 
      a backtick and could allow interpolation and even 
      multiline strings.

      Example:
      ========
      
      const myName = "Timothy korea"

      const greeting = 
        `
         Welcome to the Crib! 
         ${myName} 
         We're glad to have you here.
        `

      console.log(greeting);
*/


/* 4. What does ${} do? 
                        👇
      This allows you to insert a value or variable into a string.

      Example:
      ========

      const ageBasedProgression = "Adult man";

      console.log(`${ageBasedProgression} is permitted to drive.`);
*/


/* 5. What is string concatenation? 
                        👇
      This joins two strings together using the addition operator.

      Example:
      ========
      
      const firstName = "Miranda";

      const familyName = "curtis";

      console.log(firstName + " " + familyName);

*/


/* 6. What does .length return? 
                        👇
      .length is a built-in property that returns the number
      of value in a string or array.

      Example:
      ========

      const array = [20, 4, 5, 9, 10];

      console.log(array.length);

      //OUTPUT => 5;

      let nameOfFruit = "jackfruit";
      
      console.log(nameOfFruit.length);

      //OUTPUT => 9;
*/  


/* 7. What does .toUpperCase() do? 
                        👇
      This is a built-in method that would return 
      a new string and converts all of the lowerCase 
      to upperCase. 

      Example:
      ========

      const place = "louisville";

      console.log(place.toUpperCase());

      There is just one important thing to know,
      if i console.log the variable 'place', the value 
      isn't changed. 

      If you're gonna make use of the converted string,
      you could have it saved inside a variable.

*/     


/* 8. What does .toLowerCase() do? 
                        👇
      This is a built-in method that would return 
      a new string and converts all of the upperCase 
      to lowerCase. 

      Example:
      ========

      const place = "CALIFORNIA";

      console.log(place.toLowerCase());

      There is just one important thing to know,
      if i console.log the variable 'place', the value 
      isn't changed. 

      If you're gonna make use of the converted string,
      you could have it saved inside a variable.

*/


/* 9. What does .trim() do? 
                        👇
      .trim() is a built-in method that removes the 
      whitespace at the beginning and end of a string.
      
      Example:
      ========

      const string = "    Working perfectly      "

      console.log(string.trim());

      Note: The trim() method only removes whitespace before 
            and after the string and not within.

            if i had this "     T i m o t h y     "

            The trim() method would only remove the space before
            and after the string and not within the string.
*/        


/* 10. What does .includes() do? 
                        👇
       .includes is a method that checks for a specific value
       in an array or string. 
       
       it returns boolean:
       True / false

       Example:
       ========

       const commonHtmlGreeting = "Hello World";

       console.log(commonHtmlGreeting.includes("World"));

       //OUTPUT => true;

       const email = "user@gmail.com"

       if(email.includes("a")) {
            console.log("Valid Email Address");
       }

       Note: The includes() method is very case-sensitive. 
             you've gotta be very cautious of that.
*/        


/* 11. What does .slice() do? 
                        👇
       The method .slice() would extract a portion of a 
       string and create a new string or array without
       touching the original string.

       Syntax:

       variableName.slice(start index, end index);

       NOTE: The start index is where the extraction of the
       string would start from, and then the end index is where
       the extraction ends. 

       Example:
       ========

       const songTitle = "Joshua Fought The Battle Of Jericho."

       let's say i was gonna extract the string "Battle", all i would
       need to do is just have the start index of the string and the end 
       index.

       console.log(songTitle.slice(18, 24));

       //Output => Battle

       NOTE: The start index of the string is 18 and then i had the
             end index to 24 because slice is gonna stop before the 
             end index inputed. That's how it works.


      Example 2:
      =========

      const movieName = "Avatar The Last Air Bender";

      console.log(movieName.slice(7));
      
      //Output => The Last Air Bender;

      NOTE: if you've the start index, and then you don't 
            input the end index, javascript would extract
            from the start index and move all the way down 
            to the end of the string.

*/


/* 12. What does .startsWith() do? 
                        👇
      .startsWith() is a string method that checks if a string
      begins with specific characters.

      Example:
      ========

      const name = "Mr korea";

      console.log(name.startsWith("Mr"));

      //Output => true;

      NOTE: I was just checking if the string started with "Mr".


      Example 2:
      =========

      Let's have it for form validation:

      const usernameCheck = "@Timothykorea";

      if(usernameCheck.startsWith("@")){
            console.log("Valid username.")
      }

      else {
             console.log("Enter a valid username.");
            }
*/


/* 13. What does .endsWith() do? 
                        👇
      
       i would say the method .endsWith() is just the 
       opposite of the .startsWith() method. 
       
       It checks if a string ends with specific characters.
       
      Example:
      ========

      const name = "Mr korea";

      console.log(name.endsWith("korea"));

      //Output => true;


      Example 2:
      =========

      const name = "Mr korea";

      console.log(name.endsWith("Korea"));

      //Output => false;

      NOTE: This time the output was false. why is that?
            The string in the argument began with a "K" in 
            uppercase, and then the string which is the value
            of the variable is 'k' (lowerCase).

            endsWith() is case-sensitive. That was the reason for
            the false output.


      Example 3:
      =========  
      
      const name = "Mr korea";

      console.log(name.endsWith("rea"));
      
      //Output => true;

      ----------------------------------

      const name = "Mr korea";

      console.log(name.endsWith("a"));
      
      //Output => true;


      ----------------------------------

      const name = "Mr korea";

      console.log(name.endsWith("kore"));
      
      //Output => false;


      NOTE: Most times you've gotta include the last character
            in the string when using the endsWith() string method.
*/


/* 14. Difference between slice() and substring()? 
                        👇
       They both extract portion of strings and create 
       new string without touching the original.

       The difference between slice() and substring() is:

       slice() obeys and substring() helps.
       
       slice() starts where you ask it to and ends where you 
       ask it to. it also understands the negative index.

       substring() would swap the arguments if the start index
       is greater than the end index. it assumes you made a mistake,
       and just wanna help.


      Example:
      ========
      
      let animals = "Monkeys, Lion, Leopard, cheetah";

      console.log(animals.slice(9, 13));

      //Output => Lion

      -----------------------------------

      animals = "Monkeys, Lion, Leopard, Giraffe";

      console.log(animals.substring(9, 13));

      //Output => Lion


      Example 2:
      =========

      let animals = "Monkeys, Lion, Leopard, cheetah";

      console.log(animals.slice(-5));

      //Output => eetah;

      -----------------------------------

      animals = "Monkeys, Lion, Leopard, Giraffe";

      console.log(animals.substring(-5));

      //Output => Monkeys, Lion, Leopard, Giraffe


      NOTE: The substring doesn't work with the negative index.
            it treats it as 0. Reason we had the whole string as
            the output.


      Example 3:
      =========

      let animals = "Monkeys, Lion, Leopard, cheetah";

      console.log(animals.slice(8, 2));

      //Output => We are gonna get nothing.

      -----------------------------------      

      let animals = "Monkeys, Lion, Leopard, cheetah";

      console.log(animals.substring(8, 2));

      //Output => nkeys,


      NOTE: If the start index is greater than the end index,
            slice isn't gonna output anything.

            for substring, it's different. it assumes you made a
            mistake, and really wanna help. so, what it does is,
            it swaps the first argument with the second.
            
            This: console.log(animals.substring(8, 2)); would become

            This: console.log(animals.substring(2, 8));
      
*/


/* 15. What does replace() do? 
                        👇
       replace() would find a text and replace it with another text.
       it doesn't work with array. it's a string method.

       Example:
       ========

       const currentMood = "feeling funky";

       console.log(currentMood.replace("funky", "sentimental"));

       //Output => feeling sentimental


       Example 2:
       =========

       const groceries = "bread, cooking oil, potatoes, sugar, toiletries";

       console.log(groceries.replace("sugar", "onions"));

       //Output => "bread, cooking oil, potatoes, onions, toiletries"


       Example 3:
       =========

       const usaInstaTrend = "whoop whoop whoop daddy whoop";

       console.log(usaInstaTrend.replace("whoop", "funky"));

       //Output => funky whoop daddy whoop


       NOTE: it replaced just the first match.

*/  


/* 16. What does .split() do? 
                        👇
       split() simply means break the string whenever
       you see this separator and give me an array.

      Example:
      ========

      const learnEverydayQuote = "Your kindness lives in stories you will never hear."
      
      console.log(learnEverydayQuote.split(" "));

      //Output => ["Your", "kindness", "lives", "in", "stories", "you", "will", "never", "hear."]


      NOTE: Whenever split() sees a space, it breaks the string.


      Example 2:
      =========

      const brands = "Louis-vuitton, Dolce and Gabbana, Zara, Vogue";

      console.log(brands.split(","));

      //Output => ["Louis-vuitton", "Dolce and Gabbana", "Zara", "Vogue"];


      NOTE: Whenever split() sees a comma, it breaks the string. 


      Example 3:
      =========

      const brand = "Zara";

      console.log(brand.split(""));

      //Output => ["Z", "a", "r", "a"];
      

      NOTE: Whenever split() lacks the separator, it's gonna split
            the string into individual charaters of strings in an array.


            But if you wrote just this brands.split(), it's gonna output
            the strings back in an array.
*/


/* 17. What does charAt() do? 
                        👇
       charAt() would get the character of a string at a specific index.

       Example:
       ========

       const name = "Omette";

       console.log(name.charAt(4));

       //Output => t
       

*/  


/* 18. What is string immutability? 
                        👇
       string immutability simply means the content of a string
       cannot be changed. To modify a string, you create a new 
       string, and then assign it to a variable.

       Example:
       ========

       const name = "Omette";

       name[2] = "a";

       console.log(name);

       //Output => Omette


       NOTE: That didn't work as expected. That's because you can't
             change the content of a string. 


       Example 2:
       =========

       let user = "Omette";

       user = user.replace("e", "i");

       console.log(user);

       //Output => Omitte

       NOTE: We didn't change the original string. what we did
             was, we changed a character and assigned it to the variable.
             The variable 'user' was assigned a new value.
*/  


/* 19. How do escape characters work? 
                        👇
       The backslash indicate that the character after it 
       is a special character. 

       Example:
       ========

       const dream = "i\'d like to become a fullstack developer";
       
       //Output => i'd like to become a fullstack developer

       NOTE: The character just after the backslash was the single quote 
             and it was treated as such. 


       Example 2:
       =========

       const sentence = "she said to me \"go there and stay for a long time.\"";
       
       console.log(sentence);

       //Output => she said to me "go there and stay for long time."


       NOTE: Without the escape character, javascript might think the string
             ended at "she said to me" , and then seeing this 👉 go there and stay for a long time.""
             would really confuse javascript.




// <-------------------- Strings (Pratical) -------------------->

/*
    Question 1:
    
    Create a function getLength(str) that returns the length of a string.

    getLength("hello") => 5
    getLength("javascript") => 10
    getLength("") => 0

*/

              //👇

      function getLength(str) {
            return str.length;
      }

      console.log(getLength("hello"));
      console.log(getLength("javascript"));
      console.log(getLength(""));


/*
    Question 2:
    
    Create a function toUpperCase(str) that returns the string in a upperCase.

    toUpperCase("hello") => HELLO
    toUpperCase("javascript") => JAVASCRIPT
    toUpperCase("Tim") => TIM

*/

              //👇

      function toUpperCase(str) {
            return str.toUpperCase();
      }

      console.log(toUpperCase("hello"));
      console.log(toUpperCase("javascript"));
      console.log(toUpperCase("Tim"));      


/*
    Question 3:
    
    Create a function toLowerCase(str) that returns the string in a lowerCase.

    toLowerCase("HELLO") => hello
    toLowerCase("JAVASCRIPT") => javascript
    toLowerCase("TIM") => tim

*/

              //👇

      function toLowerCase(str) {
            return str.toLowerCase();
      }

      console.log(toLowerCase("HELLO"));
      console.log(toLowerCase("JAVASCRIPT"));
      console.log(toLowerCase("TIM")); 
      
      
/*
    Question 4:
    
    Create a function getFirstCharacter(str) that returns the first character of a string.

    getFirstCharacter("hello") => h
    getFirstcharacter("javascript") => j
    getFirstCharacter("tim") => t

*/

              //👇

      function getFirstCharacter(str) {
            return str.charAt(0);
      }

      console.log(getFirstCharacter("hello"));
      console.log(getFirstCharacter("javascript"));
      console.log(getFirstCharacter("tim"));  
      
      
/*
    Question 5:
    
    Create a function getLastCharacter(str) that returns the last character of a string.

    getLastCharacter("hello") => o
    getLastCharacter("javascript") => t
    getLastCharacter("tim") => m

*/

              //👇

      function getLastCharacter(str) {
            return str.charAt(str.length - 1);
      }

      console.log(getLastCharacter("hello"));
      console.log(getLastCharacter("javascript"));
      console.log(getLastCharacter("tim")); 
      
      
/*
    Question 6:
    
    Create a function reverseString(str) that returns the string reversed.

    reverseString("hello") => olleh
    reverseString("javascript") => tpircsavaj
    reverseString("bac") => cab

*/

              //👇

      function reverseString(str) {
            return str.split("").reverse().join("");
      }

      console.log(reverseString("hello"));
      console.log(reverseString("javascript"));
      console.log(reverseString("bac"));  
      
      
/*
    Question 7:
    
    Create a function countVowels(str) that returns the number of vowels.

    countVowels("hello") => 2
    countVowels("javascript") => 3
    countVowels("sky") => 0

*/

              //👇

      function countVowels(str) {
            const vowels = ["a", "e", "i", "o", "u"];
            let count = 0;

            for(let i = 0; i < str.length; i++){
                  if(vowels.includes(str[i])){
                        count ++;
                  }
            }

            return count;
      }

      console.log(countVowels("hello"));
      console.log(countVowels("javascript"));
      console.log(countVowels("sky"));   
      
      
/*
    Question 8:
    
    Create a function countConsonants(str) that returns the number of consonants.

    countConsonants("hello") => 3
    countConsonants("javascript") => 7
    countConsonants("sky") => 3

*/

              //👇

      function countConsonants(str) {
           const vowels = ["a", "e", "i", "o", "u"];
           let count = 0;

           for(let i = 0; i < str.length; i++){
                  if(!vowels.includes(str[i])){
                        count ++;
                  }
           }

           return count;
      }

      console.log(countConsonants("hello"));
      console.log(countConsonants("javascript"));
      console.log(countConsonants("sky"));       


/*
    Question 9:
    
    Create a function containsWord(str, word) that returns true if the word 
    exists in the string.

    containsWord("I love Javascript", "Javascript") => true
    containsWord("Hello world", "World") => false
    containsWord("frontend Developer", "Developer") => true

*/

              //👇

      function containsWord(str, word) {

           if(str.includes(word)){
                  console.log(true)
           }

           else {
                  console.log(false);
           }
      }

      console.log(containsWord("I love Javascript", "Javascript"));
      console.log(containsWord("Hello world", "World"));
      console.log(containsWord("frontend Developer", "Developer"));
      

/*
    Question 10:
    
    Create a function countSpaces(str) that returns the number
    of spaces.

    countSpaces("Hello World") => 1
    countSpaces("I love Javascript") => 2
    countSpaces("Tim") => 0

*/

              //👇

      function countSpaces(str) {
           const space = " ";
           let count = 0;

           for(let i = 0; i < str.length; i++) {

                  if(str[i].includes(space)){
                        count++;
                  }
           }

           return count;
      }

      console.log(countSpaces("Hello World"));
      console.log(countSpaces("I love Javascript"));
      console.log(countSpaces("Tim"));
    
      
/*
    Question 11:
    
    Create a function removeSpaces(str) that removes all spaces
    from a string.


    removeSpaces("Hello World") => HelloWorld
    removeSpaces("I love Javascript") => IloveJavascript
    removeSpaces("Tim") => Tim

*/

              //👇

      function removeSpaces(str) {
            
           const space = " ";
           let arrayOfStrings = [];

           for(let i = 0; i < str.length; i++) {

                  if(!str[i].includes(space)){
                       arrayOfStrings.push(str[i]);
                  }
           }

          return arrayOfStrings.join("");
      }

      console.log(removeSpaces("Hello World"));
      console.log(removeSpaces("I love Javascript"));
      console.log(removeSpaces("Tim"));

      
/*
    Question 12:
    
    Create a function capitalizeFirstLetter(str) that capitalizes
    only the first letter.


    capitalizeFirstLetter("hello") => Hello
    capitalizeFirstLetter("javascript") => Javascript
    capitalizeFirstLetter("tim") => Tim

*/

              //👇

      function capitalizeFirstLetter(str) {
            
        return str.charAt(0).toUpperCase() + str.slice(1);
            
      }

      console.log(capitalizeFirstLetter("hello"));
      console.log(capitalizeFirstLetter("javascript"));
      console.log(capitalizeFirstLetter("tim"));      


/*
    Question 13:
    
    Create a function capitalizeWords(str) that capitalizes
    the first letter of every word.


    capitalizeWords("hello world") => Hello World
    capitalizeWords("i love javascript") =>I Love Javascript
    capitalizeWords("frontend developer") => Frontend Developer

*/

              //👇

      function capitalizeWords(str) {
            const EachWordSplit = str.split(" ");
            let newArray = [];

            for(let i = 0; i < EachWordSplit.length; i++){
                newArray.push(EachWordSplit[i].charAt(0).toUpperCase() + EachWordSplit[i].slice(1));
            }

            return newArray.join(" ");
      } 


      console.log(capitalizeWords("hello world"));
      console.log(capitalizeWords("i love javascript"));
      console.log(capitalizeWords("frontend developer"));


/*
    Question 14:
    
    Create a function isPalindrome(str) that returns
    true if the string reads the same forwards and backwards.


    isPalindrome("madam") => true
    isPalindrome("racecar") =>true
    isPalindrome("hello") => false

*/

              //👇

      function isPalindrome(str) {
           const checkPalindrome =  str.split("").reverse().join(""); 

           if(str === checkPalindrome){
                  console.log(true);
           }

           else{
                  console.log(false);
           }
      } 


      console.log(isPalindrome("madam"));
      console.log(isPalindrome("racecar"));
      console.log(isPalindrome("hello"));      


/*
    Question 15:
    
    Create a function countCharacter(str, char) that counts
    how many times a character appears.

    countCharacter("banana", "a") => 3
    countCharacter("hello", "l") => 2
    countCharacter("javascript", "z") => 0

*/

              //👇

      function countNumberOfCharacter(str, char) {
           let count = 0;

           for(let i = 0; i < str.length; i++){
                  if(str[i].includes(char)){
                        count++;
                  }
           } 

           return count;
      } 


      console.log(countNumberOfCharacter("banana", "a"));
      console.log(countNumberOfCharacter("hello", "l"));
      console.log(countNumberOfCharacter("javascript", "z"));            


/*
    Question 16:
    
    Create a function removeCharacter(str, char) that removes
    all occurrences of a character.

    removeCharacter("banana", "a") => "bnn"
    removeCharacter("hello", "l") => "heo"
    removeCharacter("javascript", "a") => "jvscript"

*/

              //👇

      function countCharacter(str, char) {
           const newString = "";
           const array = [];

           for(let i = 0; i < str.length; i++){
                  if(!str[i].includes(char)){
                       array.push(str[i]);
                  }
           } 

           return array.join("");
      } 


      console.log(countCharacter("banana", "a"));
      console.log(countCharacter("hello", "l"));
      console.log(countCharacter("javascript", "a"));                  


/*
    Question 17:
    
    Create a function getLongestWord(sentence) that returns
    the longest word.

    getLongestWord("I Love Javascript") => "Javascript"
    getLongestWord("Frontend Developer Roadmap") => "Frontend"
    getLongestWord("Learn to code") => "Learn"

*/

              //👇

      function getLongestWord(sentence) {
           const eachWordSplit = sentence.split(" ");
           let longestWord = eachWordSplit[0];

           for(let i = 0; i < eachWordSplit.length; i++){
                 let currentWord = eachWordSplit[i];

                 if(longestWord.length < currentWord.length){
                        longestWord = currentWord;
                 }
           } 

           return longestWord;
           
      } 


      console.log(getLongestWord("I Love Javascript"));
      console.log(getLongestWord("Frontend Developer Roadmap"));
      console.log(getLongestWord("Learn to code"));                        


/*
    Question 18:
    
    Create a function countWords(sentence) that returns
    the number of words.

    countWords("Hello World") => 2
    countWords("I Love Javascript") => 3
    countWords("Learn to code every day") => 5

*/

              //👇

      function countWords(sentence) {
           const count = 0;
           const wordSplit = sentence.split(" ");

           return wordSplit.length;
      } 


      console.log(countWords("Hello World"));
      console.log(countWords("I Love Javascript"));
      console.log(countWords("Learn to code every day"));
      
      
/*
    Question 19:
    
    Create a function getCharacterFrequency(str) that returns
    an object containing the frequency of each character.

    getCharacterFrequency("hello") => {h: 1, e: 1, l: 2, o: 1}
    getCharacterFrequency("aaabb") => {a: 3, b: 2}

*/

              //👇

      function getCharacterFrequency(str) {
           let result = {
               
           };

           for(let i = 0; i < str.length; i++){
                  const currentCharacter = str[i];

                  if(!result[currentCharacter]){
                        result[currentCharacter] = 1;
                  }

                  else {
                        result[currentCharacter] += 1;
                  }
           }

           return result;

      } 


      console.log(getCharacterFrequency("hello"));
      console.log(getCharacterFrequency("aaabb"));      


/*
    Question 20:
    
    Create a function isAnagram(str1, str2) that returns
    true if both strings are anagrams.

    isAnagram(str1, str2) => true
    isAnagram(str1, str2) => true
    isAnagram(str1, str2) => false

*/

              //👇

      function isAnagram(str1, str2) {

            if(str1.length !== str2.length){
                  return false;
            }

            let word1 = str1.split("").sort().join("");
            let word2 = str2.split("").sort().join("");

            return word1 === word2;
           
      } 


      console.log(isAnagram("listen", "silent"));
      console.log(isAnagram("evil", "vile")); 
      console.log(isAnagram("hello", "world"));         