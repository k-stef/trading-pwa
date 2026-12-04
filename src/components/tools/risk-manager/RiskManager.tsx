import React, {useEffect, useState} from 'react';
import {Alert, Grid} from '@mui/material';
import {AccountSettings} from './AccountSettings';
import {RatioInput} from './RatioInput';
import {PositionSizeDisplay} from './PositionSizeDisplay';
import {RiskWarning} from './RiskWarning';
import {RatioOutput} from './RatioOutput';
import {
    calculateRatioPercent,
    calculateRisk,
    calculateRiskRewardRatio,
    calculateTradeReward,
    calculateTradeRisk,
} from '../../../utils/riskCalculations';
import {applyTax} from '../../../utils/tax';
import {validateRiskManagerInputs} from '../../../utils/riskValidation';
import type {RiskCalculationResult} from '../../../types/riskManager';

/**
 * Parsed trade amounts for the display. Missing or unparsable prices yield 0 / null,
 * exactly like before the logic moved to utils.
 */
const calculateTradeMetrics = (
    result: RiskCalculationResult | null,
    entryPrice: string,
    stopLossPrice: string,
    takeProfitPrice: string
) => {
    const entry = Number.parseFloat(entryPrice);
    const stopLoss = Number.parseFloat(stopLossPrice);
    const takeProfit = Number.parseFloat(takeProfitPrice);

    if (!result) {
        return {riskAmount: 0, rewardAmount: 0, riskRewardRatio: null};
    }

    const riskAmount = Number.isNaN(entry) || Number.isNaN(stopLoss)
        ? 0
        : calculateTradeRisk(entry, stopLoss, result.maxQuantity, result.totalFees);
    const rewardAmount = Number.isNaN(entry) || Number.isNaN(takeProfit)
        ? 0
        : calculateTradeReward(entry, takeProfit, result.maxQuantity, result.totalFees);
    const riskRewardRatio = Number.isNaN(entry) || Number.isNaN(stopLoss) || Number.isNaN(takeProfit)
        ? null
        : calculateRiskRewardRatio(riskAmount, rewardAmount);

    return {riskAmount, rewardAmount, riskRewardRatio};
};

const RiskManager: React.FC = () => {
    // State Management
    const [accountSize, setAccountSize] = useState<number>(10000);
    const [riskPercentage, setRiskPercentage] = useState<number>(0.25);
    const [entryPrice, setEntryPrice] = useState<string>("");
    const [stopLossPrice, setStopLossPrice] = useState<string>("");
    const [takeProfitPrice, setTakeProfitPrice] = useState<string>("");
    const [calculationResult, setCalculationResult] = useState<RiskCalculationResult | null>(null);
    const [validationErrors, setValidationErrors] = useState<string[]>([]);

    // Real-time calculations
    useEffect(() => {
        // Skip validation if required fields are empty (initial state)
        if (!entryPrice || !stopLossPrice) {
            setValidationErrors([]);
            setCalculationResult(null);
            return;
        }

        const entry = Number.parseFloat(entryPrice);
        const stopLoss = Number.parseFloat(stopLossPrice);
        const takeProfit = Number.parseFloat(takeProfitPrice);

        // Validate inputs
        const validation = validateRiskManagerInputs(
            accountSize.toString(),
            riskPercentage.toString(),
            entryPrice,
            stopLossPrice
        );

        if (!validation.isValid) {
            setValidationErrors(validation.error ? [validation.error] : []);
            setCalculationResult(null);
            return;
        }

        // Additional validation
        const errors: string[] = [];
        if (takeProfitPrice && !Number.isNaN(takeProfit) && takeProfit <= entry) {
            errors.push("Take-Profit price must be higher than Entry price.");
        }
        if (stopLoss >= entry) {
            errors.push("Stop-Loss price must be lower than Entry price.");
        }

        if (errors.length > 0) {
            setValidationErrors(errors);
            setCalculationResult(null);
            return;
        }

        // Calculate
        const result = calculateRisk(accountSize, riskPercentage, entry, stopLoss);
        setCalculationResult(result);
        setValidationErrors([]);
    }, [accountSize, riskPercentage, entryPrice, stopLossPrice, takeProfitPrice]);

    // Derived values
    const {riskAmount, rewardAmount, riskRewardRatio} =
        calculateTradeMetrics(calculationResult, entryPrice, stopLossPrice, takeProfitPrice);

    const positionSize = calculationResult?.positionSize ?? 0;
    const riskRatio = calculateRatioPercent(riskAmount, positionSize).toFixed(2);
    const rewardRatioBeforeTaxes = calculateRatioPercent(rewardAmount, positionSize).toFixed(2);
    const rewardRatioAfterTaxes = applyTax(calculateRatioPercent(rewardAmount, positionSize)).toFixed(2);

    return (
        <Grid container spacing={3} direction="column">
            {/* Account Settings */}
            <Grid>
                <AccountSettings
                    accountSize={accountSize}
                    riskPercentage={riskPercentage}
                    onAccountSizeChange={setAccountSize}
                    onRiskPercentageChange={setRiskPercentage}
                />
            </Grid>

            {/* Price Inputs (without quantity) */}
            <Grid>
                <RatioInput
                    entryPrice={entryPrice}
                    stopLossPrice={stopLossPrice}
                    takeProfitPrice={takeProfitPrice}
                    setEntryPrice={setEntryPrice}
                    setStopLossPrice={setStopLossPrice}
                    setTakeProfitPrice={setTakeProfitPrice}
                />
            </Grid>

            {/* Validation Errors */}
            {validationErrors.length > 0 && (
                <Grid>
                    {validationErrors.map((error, index) => (
                        <Alert key={index} severity="error" sx={{mb: index < validationErrors.length - 1 ? 1 : 0}}>
                            {error}
                        </Alert>
                    ))}
                </Grid>
            )}

            {/* Risk Warning */}
            {calculationResult?.isHighRisk && (
                <Grid>
                    <RiskWarning riskPercentage={riskPercentage}/>
                </Grid>
            )}

            {/* Position Size Display mit allen Risk/Reward Informationen */}
            {calculationResult && validationErrors.length === 0 && (
                <Grid>
                    <PositionSizeDisplay
                        quantity={calculationResult.maxQuantity}
                        positionValue={calculationResult.positionSize}
                        riskRewardRatio={riskRewardRatio}
                        riskAmount={riskAmount}
                        rewardAmount={rewardAmount}
                        riskRatio={riskRatio}
                        rewardRatioBeforeTaxes={rewardRatioBeforeTaxes}
                        rewardRatioAfterTaxes={rewardRatioAfterTaxes}
                    />
                </Grid>
            )}

            {/* Risk/Reward Ratio Output (nur für Fehler wenn keine Berechnung) */}
            {validationErrors.length === 0 && !calculationResult && (
                <Grid>
                    <RatioOutput
                        error={validationErrors[0]}
                        riskRewardRatio={riskRewardRatio}
                    />
                </Grid>
            )}
        </Grid>
    );
};

export default RiskManager;