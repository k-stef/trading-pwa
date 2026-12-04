import React, {useState} from "react";
import {Grid} from "@mui/material";
import {Returns} from "./Returns";
import {PriceInputFields} from "./PriceInputFields";
import {FeeInputs} from "./FeeInputs";
import {calculateReturn} from "../../../utils/returnCalculations";

export const ReturnCalc: React.FC = () => {
    const [buy, setBuy] = useState<string>("");
    const [buyQty, setBuyQty] = useState<string>("1");
    const [sell, setSell] = useState<string>("");
    const [sellQty, setSellQty] = useState<string>("1");
    const [selectedFeeButton, setSelectedFeeButton] = useState<number>(1);

    const buyNum = parseFloat(buy.replace(",", "."));
    const buyQtyNum = parseInt(buyQty, 10);
    const sellNum = parseFloat(sell.replace(",", "."));
    const sellQtyNum = parseInt(sellQty, 10);

    const result = calculateReturn(buyNum, buyQtyNum, sellNum, sellQtyNum, selectedFeeButton);
    const valid = result !== null;

    const returnEuroBeforeTaxes = result?.euroBeforeTaxes;
    const returnPercentBeforeTaxes = result?.percentBeforeTaxes;
    const returnEuroAfterTaxes = result?.euroAfterTaxes;
    const returnPercentAfterTaxes = result?.percentAfterTaxes;

    return (
        <Grid container spacing={4} direction="column">
            <Grid>
                <FeeInputs selectedFeeButton={selectedFeeButton} setSelectedFeeButton={setSelectedFeeButton}/>
            </Grid>
            <Grid>
                <PriceInputFields
                    buy={buy}
                    buyQty={buyQty}
                    sell={sell}
                    sellQty={sellQty}
                    onBuyChange={setBuy}
                    onBuyQtyChange={setBuyQty}
                    onSellChange={setSell}
                    onSellQtyChange={setSellQty}
                />
            </Grid>
            <Grid>
                <Returns
                    returnEuroBeforeTaxes={returnEuroBeforeTaxes}
                    returnPercentBeforeTaxes={returnPercentBeforeTaxes}
                    returnEuroAfterTaxes={returnEuroAfterTaxes}
                    returnPercentAfterTaxes={returnPercentAfterTaxes}
                    valid={valid}/>
            </Grid>
        </Grid>
    );
};

export default ReturnCalc;