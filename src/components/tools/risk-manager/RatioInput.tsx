import React from 'react';
import TextField from '@mui/material/TextField';
import {Grid, IconButton, InputAdornment} from "@mui/material";
import ClearIcon from '@mui/icons-material/Clear';
import {BACKGROUND_COLOR} from '../../../constants';


interface RRRPriceInputProps {
    entryPrice: string;
    stopLossPrice: string;
    takeProfitPrice: string;
    setEntryPrice: (v: string) => void;
    setStopLossPrice: (v: string) => void;
    setTakeProfitPrice: (v: string) => void;
}

export const RatioInput: React.FC<RRRPriceInputProps> =
    ({
         entryPrice,
         stopLossPrice,
         takeProfitPrice,
         setEntryPrice,
         setStopLossPrice,
         setTakeProfitPrice
     }) => (
        <Grid container spacing={2} direction="column">
            <Grid>
                <PriceInput
                    label="Entry Price"
                    value={entryPrice}
                    onChange={(e) => setEntryPrice(e.target.value)}
                    onClear={() => setEntryPrice("")}
                />
            </Grid>
            <Grid container spacing={2}>
                <Grid size={{xs: 6}}>
                    <PriceInput
                        label="Stop-Loss Price"
                        value={stopLossPrice}
                        onChange={(e) => setStopLossPrice(e.target.value)}
                        onClear={() => setStopLossPrice("")}
                    />
                </Grid>
                <Grid size={{xs: 6}}>
                    <PriceInput
                        label="Take-Profit Price"
                        value={takeProfitPrice}
                        onChange={(e) => setTakeProfitPrice(e.target.value)}
                        onClear={() => setTakeProfitPrice("")}
                    />
                </Grid>
            </Grid>
        </Grid>
    );


interface PriceInputProps {
    label: string;
    value: string;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onClear: () => void;
}

export const PriceInput: React.FC<PriceInputProps> = ({label, value, onChange, onClear}) => {
    const [isFocused, setIsFocused] = React.useState(false);

    return (
        <TextField
            label={label}
            value={value}
            onChange={onChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            type="number"
            slotProps={{
                htmlInput: {
                    step: "0.01", min: "0"
                },
                inputLabel: {
                    shrink: isFocused || !!value,
                    sx: {
                        backgroundColor: BACKGROUND_COLOR,
                        paddingX: '4px',
                        marginX: '-4px'
                    }
                },
                input: {
                    notched: false,
                    endAdornment: (
                        <InputAdornment position="end">
                            <IconButton
                                size="small"
                                onClick={onClear}
                                edge="end"
                                aria-label="clear"
                                sx={{ visibility: value ? 'visible' : 'hidden' }}
                            >
                                <ClearIcon fontSize="small" />
                            </IconButton>
                        </InputAdornment>
                    )
                }
            }}
            fullWidth
        />
    );
};
