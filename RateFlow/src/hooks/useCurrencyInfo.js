import {useEffect, useState} from "react"


function useCurrencyInfo(currency){
    const [data, setData] = useState({})
    useEffect(() => {
        const code = currency.toLowerCase();

        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${code}.json`)

        .then((res) => res.json())
        .then((res) => setData(res[code]));
        console.log(data);
    }, [currency]);
   
    return data;
}

export default useCurrencyInfo;