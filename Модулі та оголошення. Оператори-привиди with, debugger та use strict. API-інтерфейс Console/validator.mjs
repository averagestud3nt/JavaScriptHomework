export function isValidEmail(email)
{
    return /\w+@[a-zA-Z]+.com/.test(email);
}

export function isValidPhoneNubmer(phoneNumber)
{
    return /\+\(\d+\)\d+/.test(phoneNumber)
}

export function isValidLength(text,testedLength)
{
    return text.length <= testedLength; 
}