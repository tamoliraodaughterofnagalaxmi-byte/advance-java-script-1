const axios = require('axios');

function hitAPI() {
    return axios.get(`https://gist.githubusercontent.com/Shadid12/18642d735214920921f4f470300be11e/raw/6dcf7b456c40f110c313bbb1678474b01756bc1a/restaurants.json`
        
);
}

hitAPI()
.then(response => {
    const restaurants = response.data;

    const result = restaurants.map(res => {
        const sum = res.grades.reduce((acc, grade) => acc + grade, 0);
        const average = sum / res.grades.length;

        return {
            name: res.restaurant_name,
            averageGrade: average
        };
    });

    console.log("Restaurant Averages:");
    console.log(result);})
    .catch(error=>{
        console.log("error",error.message);
        console.log(error);

    });