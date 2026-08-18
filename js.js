var users = []

if (localStorage.getItem('users')) {
    users = JSON.parse(localStorage.getItem('users'))
}

var hi = () => {
    let name
    while (name = prompt("add")) {
        users.push({
            name: name, 
            id: Date.now()
        })
    }
    localStorage.setItem('users', JSON.stringify(users))
}

var addeduser = () => {
    var user = {
        id: Date.now(),
        name: prompt("add name"),
        age: parseInt(prompt("add age")),
        balance: parseFloat(prompt('enter user balance'))
    }
    users.push(user)
    localStorage.setItem('users', JSON.stringify(users))
    var usersLocalStorage = JSON.parse(localStorage.getItem('users'))
    console.log(usersLocalStorage)
}

var numberOfUsers = () => {
    console.log("Number of users:", users.length)
    return users.length
}

var addUser = () => {
    var user = {
        id: Date.now(),
        name: prompt("Enter name"),
        age: parseInt(prompt("Enter age")) || 0,
        balance: parseFloat(prompt("Enter balance")) || 0
    }
    users.push(user)
    localStorage.setItem('users', JSON.stringify(users))
    console.log("User added:", user)
    return user
}

var editUserBalanceById = (id) => {
    var user = users.find(u => u.id == id)
    
    if (user) {
        var newBalance = parseFloat(prompt(`Current balance: ${user.balance}. Enter new balance:`))
        user.balance = newBalance
        
        localStorage.setItem('users', JSON.stringify(users))
        console.log("Balance updated:", user)
        return user
    } else {
        console.log("User not found with ID:", id)
        return null
    }
}

var deleteUserById = (id) => {
    var userToDelete = users.find(u => u.id == id)
    
    if (userToDelete) {
        users = users.filter(u => u.id != id)
        
        localStorage.setItem('users', JSON.stringify(users))
        console.log("User deleted:", userToDelete)
        return userToDelete
    } else {
        console.log("User not found with ID:", id)
        return null
    }
}

var showAllUsers = () => {
    console.log("All users:", users)
    return users
}

console.log("=== User Management System ===")

console.log("Number of users:", numberOfUsers())
console.log("All users:", showAllUsers())