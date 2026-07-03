//Named function//
function sub(a,b)
{
    let c = a-b;
    console.log(c);
    return c;
}
sub(10,5); // calling the function

//Expression function//
export let sub1=function(a,b)
{
    let c = a-b;
    console.log(c);
    return sub1;   
}
console.log(sub1(20,10)); // calling the function

//Arrow function//
let sub2 = (a,b) =>
{
    let c = a-b;
    console.log(c);
    return sub2;
}
console.log(sub2(30,15)); // calling the function


