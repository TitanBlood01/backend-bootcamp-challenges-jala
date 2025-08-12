const users= ['carlos', 'ana', 'pedr@', 'laura'];

const usersHasAt = users.some(u => u.includes('@'));
console.log("There's exists some user with @?: ", usersHasAt)

const showUserAt = users.filter(u => u.includes('@'));
console.log(showUserAt);