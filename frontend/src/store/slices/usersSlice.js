
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchUsers } from '@/services/usersAPI';


export const getUsers = createAsyncThunk('users/getUsers', async () => {
    const res = await fetchUsers();
    return res;
});

const usersSlice = createSlice({
    name: 'users',
    initialState: { list: [], status: 'idle', isStale: true },
    reducers: {
        markListStale: (state) => {
            state.isStale = true;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(getUsers.fulfilled, (state, action) => {
            state.list = action.payload;
            state.status = 'success';
            state.isStale = false;
        });
    },
});

export const { markListStale } = usersSlice.actions;
export default usersSlice.reducer;