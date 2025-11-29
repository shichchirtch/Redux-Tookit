import { useDispatch } from 'react-redux'
import {addUser} from "./userListSlice.js";
import  {useState} from 'react'




function AddUserForm() {
    const [name, setName] =useState('');
    const [mail, setMail] =useState('');

    const dispatch = useDispatch();

    function handleSubmit(e){
        e.preventDefault();
        const newUser = {id: Date.now, name, mail};
        dispatch(addUser(newUser));
        setMail('');
        setName('')
    }


  return (
      <form className="add-user-form">
          <input type="text"
                 placeholder="Name"
                 value={name}
                 onChange={(e) => setName(e.target.value)}/>
          <input type="email" placeholder="Email"
                 value={mail}
                 onChange={(e) => setMail(e.target.value)}/>
          <button type="submit"
                  onClick={handleSubmit}
          >Add User
          </button>
      </form>
  );
}

export default AddUserForm;
