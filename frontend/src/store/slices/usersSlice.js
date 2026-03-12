
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchUsers } from '@/services/usersAPI';


export const getUsers = createAsyncThunk('users/getUsers', async () => {
    const res = await fetchUsers();
    return res;
});

const usersSlice = createSlice({
    name: 'users',
    initialState: { list: [], status: 'idle' },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getUsers.fulfilled, (state, action) => {
            const newList = action.payload;


            const currentIds = state.list.map(u => u.id).sort().join(',');
            const newIds = newList.map(u => u.id).sort().join(',');

            if (state.list.length === 0 || currentIds !== newIds) {
                state.list = newList;
                state.status = 'success';
            }
        });
    },
});

export default usersSlice.reducer;