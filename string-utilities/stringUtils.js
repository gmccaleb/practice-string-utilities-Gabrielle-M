/*
○ Define and export the following functions:
■ capitalize(str): Converts the first letter of a string to
uppercase.
■ reverse(str): Reverses the characters in a string.
■ contains(str, substr): Checks if a substring exists within a string and returns true or false.
*/

function capitalize(str){
    if (!str) return "";
    return str[0].toUpperCase() + str.slice(1);
}

function reverse(str){
    if (!str) return "";
    return str.split("").reverse().join("");
}

function contains (str, substr){
    if (!str || !substr) return false;
    return str.includes(substr);
}


module.exports = { capitalize, reverse, contains};
