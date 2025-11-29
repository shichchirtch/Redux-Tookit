import {useDispatch} from 'react-redux'
import {selectedUser, clearSelectedUser} from './userDetailsSlice.js'
import {useSelector} from 'react-redux'


function SelectedUserDetails() {

    const d = useDispatch()
    const selectUserId = useSelector(state => state.userDetail.selectedUserId)
    const allUsers = useSelector((state) => state.userList.users);


    if (!selectUserId){
        return <p>No users vybrano</p>
    }

    const  user = allUsers.find((user) => user.id === selectUserId);

    if  (!user){
        return <p>Not Found</p>
    }




    return (
    <div className="selected-user-details">
      <h2>Selected User</h2>
      <p>
        <strong>Name: {user.name} </strong>

      </p>
      <p>
        <strong>Email: {user.email}</strong>
      </p>

      <button className="clear-btn"
      onClick={()=> d(clearSelectedUser())}
      >Clear Selection</button>
    </div>
  );
}

export default SelectedUserDetails;
