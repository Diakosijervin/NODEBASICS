let count = 0;

const intervalid = setInterval(()=>{
    console.log('Hello isang poging katulad ko!!');
    count++;

    if (count === 5){
        clearInterval(intervalid);
    }
},1000);