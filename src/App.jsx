
import './App.css'
import UserCard from './UserCard'
import Product from './Product';
import Greeting from './Greeting';
import Post from './Post';
import Student from './Student';
import Employee from './Employee';
import Movie from './Movie';
import CartItem from './CartItem';
import Course from './Course';
import Weather from './Weather';

function App() {  //parent 
 const emp ={
  "name": "Rohit Mehata",
  "email":"rohit.mehta@example.com",
  "role":"Admin"
 };

 const pro={
  "productName":"Bluetooth Headphones",
  "price":2499,
  "inStock":true
 };

 const person={
  "name":"Snehal"
 };

 const postData = {
  title: "Getting Started with React",
  author: "Kunal Verma",
  content: "React is a JavaScript library for building user interfaces..."
};

const studentData = {
  name: "Aditi Sharma",
  rollNo: "STU102",
  marks: 35
};

const empData = {
  name: "Rajesh Kumar",
  department: "Finance",
  salary: 55000
};

const movieData = {
  title: "3 Idiots",
  director: {
    name: "Rajkumar Hirani",
    age: 60
  }
};

const cartData = {
  item: "Laptop",
  quantity: 2,
  price: 45000
};

const courseData = {
  courseName: "Full Stack Development",
  modules: ["HTML", "CSS", "JavaScript", "React", "Node.js"]
};

const weatherData = {
  city: "Delhi",
  temperatureC: 28,
  condition: "Sunny"
};

  return (
    <>
      <UserCard data={emp}/>  
      <Product data={pro}/> 
      <Greeting data={person}/>
      <Post data={postData}/>
      <Student data={studentData} />
      <Employee data={empData} />
      <Movie data={movieData} />
      <CartItem data={cartData} />
      <Course data={courseData} />
      <Weather data={weatherData} />


    </>
  )
}

export default App
