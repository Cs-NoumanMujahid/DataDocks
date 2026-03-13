import InputField from './InputField';
import { Box, MenuItem } from '@mui/material';

/**
 * Reusable Customer Form component.
 * Decoupled from state management to allow use in both "Add" and "Edit" contexts.
 */
export default function CustomerForm({ formData, handleChange }) {
    return (
        <Box component="form" sx={{ mt: 1 }}>
            <InputField
                label="Customer Name"
                name="name"
                value={formData.name || ''}
                onChange={handleChange}
                required
            />
            <InputField
                label="Phone Number"
                name="phone"
                value={formData.phone || ''}
                onChange={handleChange}
                required
            />
            <InputField
                label="Status"
                name="status"
                value={formData.status || ''}
                onChange={handleChange}
                select
            >
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="inactive">Inactive</MenuItem>
            </InputField>
        </Box>
    );
}
