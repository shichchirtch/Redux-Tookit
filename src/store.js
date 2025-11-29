import {configureStore} from "@reduxjs/toolkit"
import userListReducer from './features/usersList/userListSlice'
import userDetailReducer from './features/userDetails/userDetailsSlice'

const store = configureStore({
    reducer : {
        userList: userListReducer,
        userDetail: userDetailReducer,
    },
});

export default store;