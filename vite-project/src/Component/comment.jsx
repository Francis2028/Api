// API - Application Programming Interface
// The type of API the Web uses is called RESTful API
// REST - Representational State Transfer
// An API is a set of rules that allows different software entities to communicate with each other
// In web development, APIs allow the frontend (client) to communicate with the backend (server)
// APIs define endpoints (URLs) that the client can use to request data or perform actions on the server
// Common HTTP methods/actions used in RESTful APIs include GET, POST, PUT, DELETE
// Get - Retrieve data from the server (placeholder)
// Post - Send data(user) to the server(backend) to create a new resource - for example, register a new user
// Put - Update an existing resource(user) on the server - for example, update user details (password - forgot password case)
// Delete - Remove a resource(user) from the server
// APIs often return data in JSON (JavaScript Object Notation) format, which is easy to read and parse

import { useEffect, useState } from "react"

// here we make sure fetch() method to make API calls from the frontend to the backend

function App() {
    // the reason why we passed an empty array to this useState value is to make sure the app doesnt return error
    // if the data is not fetched yet from the API
    const [comments, setcomments] = useState([]); // state to hold the data fetched from the API

    useEffect(
        function () {
            console.log('to make call happen once');
            fetch('https://jsonplaceholder.typicode.com/comments', {
                method: 'GET'
            })
                .then(function (data) {
                    // at this point the data has not been converted to usable form yet
                    // as a result, the data is processed and passed down to the second .then()
                    // it converts the raw data to json format
                    return data.json()
                })
                .then(function (processedData) {
                    // console.log(processedData);

                    // here the data becomes an array of objects
                    // for us to be able to use the data in our application, we need to store it in state (useState)
                    setcomments(processedData);
                })
                .catch(function (error) {
                    console.log(error);
                })
        },
        [] // empty array of depency means this effect runs only once
    );

    console.log(comments);

    return (
        <div>
            <h1>API - Application Programming Interface</h1>
            <div className="comments">
                {comments.map(function (comment) {
                    return (
                        <div key={comment.id} className="comment">
                            <h2>{comment.name}</h2>
                            <p>{comment.body}</p>
                            <p>{comment.email}</p>
                            <p>{comment.body}</p>
                        </div>
                    )
                })}
            </div>

        </div>
    )
}

export default App;