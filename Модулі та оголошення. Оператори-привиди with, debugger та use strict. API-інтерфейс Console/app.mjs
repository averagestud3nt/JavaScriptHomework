export function showOptions(...functions)
{
    let counter = 1;
    for (let item of functions) {   
        console.log(`${counter++} - ${item.name}`);
        
    }
}

export function executeFunctionChoice(options = {index: undefined, value: undefined},...functions)
{
    if (options["index"] !== undefined && functions[options["index"]])
    {
        if (options["value"])
        {
            return functions[options["index"]](options["value"]);
        }
        else
        {
            return functions[options["index"]]();
        }
    }
}