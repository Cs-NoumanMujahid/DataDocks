import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchCustomers } from '@/services/customersAPI';


export const getCustomers = createAsyncThunk('customers/getCustomers', async () => {
    const res = await fetchCustomers();
    return res;
});

const customersSlice = createSlice({
    name: 'customers',
    initialState: { list: [], status: 'idle', isStale: true },
    reducers: {
        markListStale: (state) => {
            state.isStale = true;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(getCustomers.fulfilled, (state, action) => {
            state.list = action.payload;
            state.status = 'success';
            state.isStale = false;
        });
    },
});

export const { markListStale } = customersSlice.actions;
export default customersSlice.reducer;