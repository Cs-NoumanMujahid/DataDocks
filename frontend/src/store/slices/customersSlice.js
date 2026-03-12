import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchCustomers } from '@/services/customersAPI';


export const getCustomers = createAsyncThunk('customers/getCustomers', async () => {
    const res = await fetchCustomers();
    return res;
});

const customersSlice = createSlice({
    name: 'customers',
    initialState: { list: [], status: 'idle' },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getCustomers.fulfilled, (state, action) => {
            const newList = action.payload;

            // Compare IDs only
            const currentIds = state.list.map(c => c.id).sort().join(',');
            const newIds = newList.map(c => c.id).sort().join(',');

            if (state.list.length === 0 || currentIds !== newIds) {
                state.list = newList;
                state.status = 'success';
            }
        });
    },
});

export default customersSlice.reducer;