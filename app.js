function factorical(x){
    var result=1
      for(var i=1;i<=10;i++){
         result= result*i

      }
      console.log(i,result);
}
factorical(20)


function calculatehyp(p,b){
       var hypsquare = p*p 
       var basesquare =b*b
       var  result = hypsquare+basesquare
       console.log(5,2);
}


var sub1 = Number(prompt("Enter first number"));
var sub2 = Number(prompt("Enter second number"));
var sub3 = Number(prompt("Enter third number"));
var sub4 = Number(prompt("Enter fourth number"));

// Average calculate 
var average = (sub1 + sub2 + sub3 + sub4) / 4;

// Result 
alert("The average is: " + average);





//Plindrome Checker
var word = "jawairia"
var result = ""

for(var i = word.length-1 ; i>=0; i--){
    // console.log(word[i]);
    result += word[i]
}
console.log(result);
if(word == result){
    console.log("Its A Palindrome word");   
}else{  
    console.log("Its not A Palindrome word");
}

