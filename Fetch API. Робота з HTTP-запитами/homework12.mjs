export async function fetchByUrl(url,controller)
{
    try
    {
        let result = await fetch(url,{
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
    
            signal: controller.signal  
            });
        
        if (!result.ok) {
            return;
        }
        let jsonResult = await result.json();

        return(jsonResult);
    }
    catch{};
}


