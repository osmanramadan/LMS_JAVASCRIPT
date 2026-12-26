

// ADD USERS PART




function getUsers() {

    let data = JSON.parse(localStorage.getItem("users")) || []

    return data;

    }



