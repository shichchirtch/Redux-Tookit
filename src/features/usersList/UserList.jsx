import {useSelector, useDispatch} from "react-redux";
import {deleteUser, fetchUsers} from "./userListSlice.js";
import {selectedUser} from "../userDetails/userDetailsSlice.js";


function UserList() {
    const  dispatch = useDispatch()

    const allUsers = useSelector((state) => state.userList.users);


    return (
    <div className="user-list">
      <h2>User List</h2>

      {/* Кнопка загрузки */}
      <button className="load-btn"
      onClick={()=> dispatch(fetchUsers())}
      >Load Users</button>

      <ul>
          {allUsers.map(user => (<li key={user.id}>
                  <span>{user.name} - {user.mail}</span>

                  <div className="btn-group">
                      <button className="select-btn"
                              onClick={()=> (dispatch(selectedUser(user.id)))}

                      >Select</button>

                      <button className="delete-btn"
                             onClick={() => dispatch(deleteUser(user.id))}
                      >Delete</button>
                  </div>
              </li>
          ))}
      </ul>
    </div>
  );
}

export default UserList;
