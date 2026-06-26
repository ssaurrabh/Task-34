# Task-34
Task Management API

1. Overview and API Planning:
>>Data Constinuity - data should be persistent locally
>>ID should also be generated

2.Request and Response Format:
>>Content - 'application/json'
>>Success - {"success":true, "data":...}
>>error - {"success":false, "message":"Err"}

3. Docs of the Endpoints
>>GET - to retrieve all tasks
>>PUT - to edit aspecific task by putting thespecific id
>>DELETE - to delete task with a specific id
>>POST - to post new task to the database