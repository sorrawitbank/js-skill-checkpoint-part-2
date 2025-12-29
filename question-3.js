// เริ่มเขียนโค้ดตรงนี้
async function getUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();
    return data;
  } catch (error) {
    return [];
  }
}

const users = await getUsers();
const filterUsers = users
  .filter((user) => user.name.length > 17)
  .map((user) => user.name);
console.log(filterUsers);
