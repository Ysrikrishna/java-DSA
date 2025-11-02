const url = "https://api.open-meteo.com/v1/forecast?latitude=35&longitude=139&hourly=temperature_2m";

const request = new Request(url, {
    headers: {
        contentType: "application/json",

    }
})

async function getWeather() {
    try {
         const response = await fetch(request);
            const data = await response.json();
        if (response.status == 200) {
           
            console.log('Success',response );
        }else{
            console.log('server Error', data.error.message);
        }

    } catch (error) {
        console.log('Error', error);
    }

}

getWeather();

// how give perameter to get request
// first one the give parameter we use ? and then &
// second one is Header 

