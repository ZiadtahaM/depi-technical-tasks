let users = [{
    id: 1,
    name: 'John',
    email: "john@gmmail.com",
    age: 30
}, {
    id: 2,
    name: 'samer',
    email: "samer@gmmail.com",

    age: 30
}, {
    id: 3,
    name: 'fady',
    email: "fady@gmmail.com",

    age: 30
}, {
    id: 4,
    name: 'mohamed',
    email: "mohamed@gmmail.com",
    age: 30
}]
export const getAllUsers = (req, res) => { // getAllUSer
    res.json(users)
}
export const addUser =  (req, res) => {// adduser
    let { id, name, email, age } = req.body;
    console.log(req.body);
    let exsistUser = users.find(user => user.email == email);
    if (exsistUser) {
        res.json({ message: 'user already exsist' })
    } else {
        users.push({ id, name, email, age });
        res.json(users)
    }
}
export const updateUser =  (req, res) => { // update user
    let { id } = req.params;
    let { name } = req.body;
    let userIndex = users.findIndex(user => user.id == id);
    if (userIndex == -1) {
        res.json({ message: 'user not found' })
    } else {
        users[userIndex].name = name;
        res.json({ message: 'user updated ', users })
    }
}
export const deleteUser = (req, res) => { // delete User
    let { id } = req.params;
    let userIndex = users.findIndex(user => user.id == id);
    if (userIndex >= 0) {
        users.splice(userIndex, 1)
        res.json({ message: "user deleted ", users })
    } else {
        res.json({ message: "user not found" })
    }
}