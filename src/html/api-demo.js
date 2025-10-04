/**
 * API Demo JavaScript
 * Demonstrates API calls and error handling.
 */

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';
const output = document.getElementById('api-output');

async function fetchUsers() {
    try {
        output.textContent = 'Loading users...';
        
        const response = await fetch(`${API_BASE_URL}/users`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const users = await response.json();
        
        output.textContent = `Found ${users.length} users:\n\n`;
        output.textContent += users.map(user => 
            `ID: ${user.id}\nName: ${user.name}\nEmail: ${user.email}\nUsername: ${user.username}\nWebsite: ${user.website}\n---`
        ).join('\n');
        
    } catch (error) {
        output.textContent = `Error fetching users: ${error.message}`;
        console.error('Error:', error);
    }
}

async function createUser() {
    try {
        output.textContent = 'Creating user...';
        
        const newUser = {
            name: 'John Doe',
            email: 'john.doe@example.com',
            username: 'johndoe',
            website: 'johndoe.com'
        };
        
        const response = await fetch(`${API_BASE_URL}/users`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newUser)
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const createdUser = await response.json();
        
        output.textContent = `User created successfully!\n\n`;
        output.textContent += `ID: ${createdUser.id}\n`;
        output.textContent += `Name: ${createdUser.name}\n`;
        output.textContent += `Email: ${createdUser.email}\n`;
        output.textContent += `Username: ${createdUser.username}\n`;
        output.textContent += `Website: ${createdUser.website}\n`;
        
    } catch (error) {
        output.textContent = `Error creating user: ${error.message}`;
        console.error('Error:', error);
    }
}

// Initialize API demo
document.addEventListener('DOMContentLoaded', () => {
    output.textContent = 'Click a button to test the API functionality.';
});

