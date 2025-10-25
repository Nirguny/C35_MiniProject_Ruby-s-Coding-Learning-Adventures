import React, { useState } from 'react';
import'./App.css';
import CourseList from './CourseList';

function App(){
  const [courses,setCourses]=useState([
    {id:1,title:'introduction to javascript',description:'Learn the basics of JavaScript programming.'},
      { id: 2, title: 'React Fundamentals', description: 'Explore the fundamentals of framework.' },
      { id: 3, title: 'HTML', description: 'Explore the fundamentals of HTML.' }
  ]);

  return(
    <div className="App">
      <header  className="header">
        <h1>
          Coding Learning Websites
        </h1>
      </header>
      <CourseList courses={courses}/>
      <footer className="footer">
          <p>&copy; 2024 Copyright Learning Website</p>
      </footer>
    </div>
  );
  
}
export default App;