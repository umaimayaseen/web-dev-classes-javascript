import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './component/Header';
import Footer from './component/Footer';
import Task from './component/Task';
import { myDatabase } from './supabaseClient';

function App() {

    const [tasks, setTasks] = useState([]); 

    async function loadFromCloud() {
        const response = await myDatabase
            .from('todos')
            .select('*');

        if (response.data) {
            setTasks(response.data);
        }

    }

    async function deleteTask(id) {

        await myDatabase
         .from('todos')
         .delete()
         .eq('id', id)

        loadFromCloud();
    }
    async function editTask(id){
        const editing = prompt("edit task")

        if (!editing) return;

        await myDatabase
        .from('todos')
        .update({task : editing})   
        .eq('id', id)    


    loadFromCloud();
    }   
    
    
    
    useEffect(() => {
            loadFromCloud();
        }, []);

    
    return (
        <div className="app-wrapper">
            <Header />
            
            <main className='main-container'>

                 <Task refreshList={loadFromCloud} />

                <h2>Tasks:</h2>
                   <ul className='todo-list-container'>
                        {tasks.map((item) => (
                            <li key={item.id} className='todo-card'>
                              
                                {item.task}
                                <button onClick={() => deleteTask(item.id)}>Delete</button>
                                <button onClick={() => editTask(item.id)}>Edit</button>
                            </li>

                        ))}

                   </ul>
            </main>

      
            <Footer />
        </div>
    );
}
export default App;