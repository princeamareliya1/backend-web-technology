
const myUrl = new URL('https://example.com');

myUrl.pathname = '/products';

myUrl.searchParams.append('category', 'laptops');
myUrl.searchParams.append('sort', 'price');

console.log("Final URL:", myUrl.toString());
