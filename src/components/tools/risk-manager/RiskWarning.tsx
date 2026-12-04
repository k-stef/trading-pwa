import React from 'react';
import { Alert, AlertTitle } from '@mui/material';
import { formatPercentage } from '../../../utils/formatters';
import { isHighRisk } from '../../../utils/riskCalculations';
import { RISK_WARNING_THRESHOLD } from '../../../constants';

interface RiskWarningProps {
  riskPercentage: number;
}

export const RiskWarning: React.FC<RiskWarningProps> = ({ riskPercentage }) => {
  if (!isHighRisk(riskPercentage)) {
    return null;
  }

  return (
    <Alert severity="warning">
      <AlertTitle>High Risk!</AlertTitle>
      Your risk of {formatPercentage(riskPercentage)} exceeds the recommended limit of {formatPercentage(RISK_WARNING_THRESHOLD)} per trade.
    </Alert>
  );
};
