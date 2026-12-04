import React, {useState, useRef} from 'react';

const isIOS = typeof navigator !== 'undefined' && /iPad|iPhone|iPod/.test(navigator.userAgent);
import {Box, Grid, Slider, TextField, Typography} from '@mui/material';
import {BACKGROUND_COLOR, TRANSACTION_FEE} from '../../../constants';

interface NewPurchaseProps {
    newShares: number;
    newPrice: string;
    onSharesChange: (value: number) => void;
    onPriceChange: (value: string) => void;
}

export const NewPurchase: React.FC<NewPurchaseProps> = ({
    newShares,
    newPrice,
    onSharesChange,
    onPriceChange,
}) => {
    const [localShares, setLocalShares] = useState(newShares);
    const [priceFocused, setPriceFocused] = useState(false);
    const lastValueRef = useRef(newShares);

    React.useEffect(() => {
        setLocalShares(newShares);
    }, [newShares]);

    const totalCost = newShares * Number.parseFloat(newPrice || '0') + TRANSACTION_FEE;

    return (
        <Grid container spacing={2} direction="column">
            <Grid>
                <Typography variant="h5" color="text.secondary" gutterBottom>
                    New Purchase
                </Typography>
            </Grid>
            <Grid>
                <Typography gutterBottom>
                    Number of Shares: {localShares}
                </Typography>
                <Box sx={{px: 1.5}}>
                    <Slider
                        value={localShares}
                        onChange={(_, value) => {
                            const numValue = value as number;
                            setLocalShares(numValue);
                            lastValueRef.current = numValue;
                        }}
                        onChangeCommitted={() => {
                            onSharesChange(lastValueRef.current);
                        }}
                        min={1}
                        max={200}
                        step={1}
                        valueLabelDisplay="auto"
                        valueLabelFormat={(value) => `${value}`}
                        slotProps={{
                            root: {
                                onMouseDown: isIOS ? (e: React.MouseEvent) => {
                                    e.preventDefault();
                                } : undefined
                            }
                        }}
                    />
                </Box>
            </Grid>
            <Grid>
                <TextField
                    label="Price per Share (€)"
                    value={newPrice}
                    onChange={(e) => onPriceChange(e.target.value.replace(',', '.'))}
                    onFocus={() => setPriceFocused(true)}
                    onBlur={() => setPriceFocused(false)}
                    type="number"
                    slotProps={{
                        htmlInput: {min: "0", step: "0.01"},
                        inputLabel: {
                            shrink: priceFocused || !!newPrice,
                            sx: {backgroundColor: BACKGROUND_COLOR, paddingX: '4px', marginX: '-4px'}
                        }
                    }}
                    fullWidth
                />
            </Grid>
            <Grid>
                <Typography variant="body2" color="text.secondary">
                    Total Cost: {totalCost.toFixed(2)} € (incl. {TRANSACTION_FEE}€ transaction fee)
                </Typography>
            </Grid>
        </Grid>
    );
};
