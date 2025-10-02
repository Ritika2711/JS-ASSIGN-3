
/*Q1. Count Characters
You are given a string S, and your task is to return an array B(having a size of 2), where B[0] contains the count of character A (uppercase) in string S and B[1] contains the count of character D (uppercase) in string S.
Note: You have to complete countCharacters function. No need to take any input.*/

// let S = "aAAabDdbaDdAaDDbfdhgygbD";
// let count = 0;
// let count1 = 0;
// for (let i of S){
// if (i === 'A' ){
//     count++;
// } else if (i==='D'){
//     count1++;
// }
// }
// console.log(count);
// console.log(count1)

console.log("Answer 1")
let S = "aAAabDdbaDdAaDDbfdhgygbD";
function countCharacter(S){
let B =[0,0];
for (let i=0 ; i<S.length; i++)
    {
    if(S[i]==='A'){
        B[0]++;
    } else if (S[i]==='D'){
        B[1]++;
    }
    
}
return B;
}
console.log( countCharacter(S))

/*Q2. Count the Heads Tina is given a string S which contains the first
 letter of all the student names in her class. She got a curiosity to 
 check how many people have their names starting from the same alphabet.
  So given a string S, she decided to write a code that finds out the 
  count of characters that occur more than once in the string.
   Note: You have to complete Count Head function. No need to take any
//     input.*/
// let ch ="asdsdfgsfdaghtfrgrgyghytgf"
// function countHead(ch){
//     for(let i==i ; i>=2; i++){
//        console.log(ch,i);
        
//     }
   
// }
// console.log(countHead(ch))


/*Q3. Count the Vowels You are given a string S containing both 
uppercase and lowercase letters. You need to find out the number 
of vowels in the given string. Note: You have to complete
 Count_Vowel function. No need to take any input.*/
console.log("Answer 3")
 let string = "preabytes";
 function countVowel(string){
    let v = "aeiou";
    let n =0;
    for (let c of string){
        if(v.includes(c)){
            n++;

        }
    }
    return n;
 }
 console.log(countVowel(string));

/* Q4. Concatenate the Strings You are given two strings S1 and S2 
 (containing both uppercase and lowercase letters), You need to 
 retrun a string which is the concatenation of both the given strings.
  Note: You have to complete Concatenate_Strings function. No need to 
  take any input.*/
  console.log("Answer 4")
    let s1 = "I am learning ";
  let s2 = " Javascript";
  function Concatenate_Strings(){
  
    let s3 = s1.concat(s2);
    return s3;
  }
  console.log(Concatenate_Strings());

  /*Q5. Find Length You are given a string S, and your task is to 
  return the length of the string S. Note: You have to solve it 
  without using length method. You have to complete findLength
   function. No need to take any input. */
console.log("Answer 5")
   let string1 ="Javascript";
   let length ="0";
   function findLength(){
    for ( let i of string1){
        length++;
    }
    return length;
   }
   console.log(findLength());

   /*Q6. Find the Winner 
   You are given a string S consisting of two 
   letters A and D,where each character represent the winner of N games
    played between Aditya and Danish, where letter A represents the win 
    of Aditya and letter D represents the win of Danish. You need to 
    find out the that which player wins the maximum number of games
     or there is a draw between them. Note: You have to complete
      Game_Winner function. No need to take any input*/
console.log("Answer 6")
      let str = "ADDAAADDAAAAADADDD"
      let count =0;
      let count1 =0;
      
        for(let i of str){
            if(i==="A"){
                count++;
            }else if(i=== "D"){
                count1++
            }
        }
      console.log("Aditya won ",count,"times");
      console.log("Danish won",count1,"times");
        
      if(count > count1){
        console.log("Aditya is winner")
      }else if(count < count1){
          console.log("Danish is winner")
        }else
            console.log("draw")

           
    /*Q7. Join Strings You are given two strings S and P, and your 
    task is to concatenate them and return the concatenated string.
     Note: You have to complete joinStrings function. No need to 
    take any input. */  
    console.log("Answer 7")      
let st1= " java"
let st2 ="string";
function joinString(){
    let st3 = st1 + st2;
    return st3;

}
console.log(joinString())


    
/*Q8. Plaindrome Check You are given a string S,
 Your task is to check wether the given string is a
  Palindrome or not. A Palindrome is a string, which
   turnout same when read in reverse direction. 
   Example: "naman" is a Palindrome. String can 
   contain both upppercase lowercase letters. 
   Note: You have to complete Plain_Check function.
    No need to take any input.*/
console.log("Answer 8")
        let Palindrome = "PALAp";
       let Palindrome1 = Palindrome.toLocaleLowerCase();
       let revpalindrome = Palindrome.split('').reverse().join('').toLowerCase();
function plain_check(){
       if(Palindrome1 === revpalindrome){
           console.log("the given string is palindrome");
           return true;
       } else{
           console.log("the given string is not a palindrome")
           return revpalindrome;
    }
}
    console.log(plain_check())



    /* Q9. Reverse the String You are given a string S, Your
     task is to Reverse the string. String can contain both 
     upppercase lowercase letters. Note: You have to complete
      Reverse_String function. No need to take any input. */
console.log("Answer 9")
      let string11 = " Hi, I am learning Javascript";
      let revstring11 = string11.split('').reverse().join('');
      console.log(revstring11);


    /* Q10. Match the Strings You are given two strings S1 and S2,
     Your task is to print YES if both strings are same else print
      NO. Note: You have to complete String_Match function. 
      No need to take any input.*/
console.log("Answer 10")

let str5= "Javascript "
let str6 = "Javascript "
function string_match(){
    if (str5 === str6){
        console.log("string matched");
        return true;
    }
    else{
        console.log("not matched");
        return false;
    }
}
console.log(string_match());





/**Q11. String Replace You are given a string S, along with
a pattern string and a text string. You need to repalce the 
pattern string in S to the text string. Note: You have to complete
 Replace function. No need to take any input. */
console.log("Answer 11")
 let str7 =" Hi, I am You. You Prebytes"
 function replace() {
 str8= str7.replace("You. You","");
//  console.log(str8);
 return str8;

 }
 console.log(replace())

/*  Q12. Split the String You are given a string S, Your task
 is to split the string with respect to spaces. Note: You have
  to complete Split_the_String function. No need to take any input. */

 let str9= "I am learning Javascript" 
 function Split_string(){

     str10 = str9.split(' ');
     return str10;
 }
 console.log(Split_string())

/**Q13. Count the Vowels and Consonants You are given a string S 
 * containing both uppercase and lowercase letters. You need to 
 * find out the number of vowels and the number of consonants in
 *  the given string. Note: You have to complete Count_Vowels 
 * function and Count_Consonants function. No need to take any input.*/
 let str12 = "piinacio";
 let vv ="aeiouuAEIOU"
 let count_vow= 0;
 let count_const= 0;
 function count_vowel(){
    for (let i =0; i<=str12.length;i++){
        console.log(str12[i])
       if (str12[i]=="a"||str12[i] =="e"|| str12[i] =="o"||str12[i] =="i"||str12[i] =="u"){
         count_vow++;
       }else{
         count_const++;
       }
    }
    return [count_vow , count_const];
 }
console.log(count_vowel());


// ---------------OR----------------------------//
//  function count_vowel(){
//     for (let i =0; i<=str12.length;i++){
// for  (let chh of str12 )   {
// if (vv.includes(chh)){
//     count_vow++;
// }else{
// count_const++;
//  }
// }
// return [count_vow++,count_const++ ]

// //  }
//     }
// }
//  console.log(count_vowel())