/* 
Given an integer x, return true if x is a palindrome, and false otherwise.
 */

let number = 121;


function isPalindrome(x) {
    if(x < 0) {
        return false;
    }
    let stringNumber = String(x);
    let reversedNumber = '';
    for (let i = stringNumber.length - 1; i >= 0; i--) {
        reversedNumber += stringNumber[i];
    }
    if (stringNumber === reversedNumber) {
        return true;
    }
    return false;

}

isPalindrome(number);