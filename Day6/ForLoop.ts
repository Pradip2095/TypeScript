//for loop
// A for loop is typically used when numbwer of iterations is known beforehead

/*
syntax

for(initialization; condition; increment/decrement){
statements;
}

// inilization happen only one then check condition execute statement and then inc/dec

*/

//Example 1: print 1...10

/*for(let i=1; i<=10; i++){
console.log(i);
}*/


// print even numbers 2, 4....10
/*for(let i=1; i<=10; i++){

    if(i%2==0){
        console.log(i)
    }
}*/

// print odd numbers 2, 4....10
for(let i=1; i<=10; i++){

    if(i%2!=0){
        console.log(i)
    }
}

