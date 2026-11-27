export function factorial(number)
{
    if (number != 0)
    {
        return number * factorial(number - 1);
    }
    return 1;
}

export function tothepowerof3(number)
{
    return number*number*number;
}