import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    selectedUserId: null,
}

const userDetailSlice = createSlice({
    name:'userDetails',
    initialState,
    reducers: {
        selectedUser(state, action) {
            state.selectedUserId = action.payload
        },
        clearSelectedUser (state){
            state.selectedUserId = null;
        }
    }
})

export default userDetailSlice.reducer
export const {selectedUser, clearSelectedUser} = userDetailSlice.actions