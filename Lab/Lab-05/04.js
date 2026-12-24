
const myUrl = new URL('https://example.com:8080/api/users?role=admin&active=true');

console.log("Protocol:", myUrl.protocol);
console.log("Hostname:", myUrl.hostname);
console.log("Pathname:", myUrl.pathname);

console.log("Query Parameters:");
myUrl.searchParams.forEach((value, key) => {
    console.log(key + ":", value);
});
