const axios = require('axios');
const readlineSync = require('readline-sync');

// Step 1: Prompt the user for a GitHub username
const username = readlineSync.question('Enter a GitHub username: ');

// Step 2: Create a function hitAPI(username)
function hitAPI(username) {
    // Calls the GitHub API and returns the resulting promise
    return axios.get(`https://api.github.com/users/${username}`);
}

// Step 3: Handle the promise
console.log('Searching...');

hitAPI(username)
    .then(response => {
        // If successful, print the details
        const data = response.data;
        console.log('\n--- Result Found ---');
        console.log(`Full Name: ${data.name || 'No name provided'}`);
        console.log(`Username: ${data.login}`);
        console.log(`Followers: ${data.followers}`);
    })
    .catch(error => {
        // If there's an error (like the user doesn't exist)
        console.log('\nError: Could not find that user. Please check the spelling.');
    });
