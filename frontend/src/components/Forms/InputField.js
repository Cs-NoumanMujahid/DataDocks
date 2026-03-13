import { TextField } from '@mui/material';

/**
 * Reusable Input Field component using MUI TextField.
 * Designed with a consistent 12px border radius to match the application's premium aesthetic.
 */
export default function InputField({ label, name, value, onChange, ...props }) {
    return (
        <TextField
            label={label}
            name={name}
            value={value}
            onChange={onChange}
            fullWidth
            margin="normal"
            variant="outlined"
            autoComplete="off"
            sx={{
                '& .MuiOutlinedInput-root': {
                    borderRadius: '12px',
                    transition: '0.3s',
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#ff9800',
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#ff9800',
                    }
                },
                '& .MuiInputLabel-root.Mui-focused': {
                    color: '#ff9800',
                }
            }}
            {...props}
        />
    );
}
