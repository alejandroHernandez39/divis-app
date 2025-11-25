//Conversor Container Component
import React, { useState } from 'react';
import ConvertForm from './ConvertForm';
import ConvertResult from './ConvertResult';
import './ConvertContainer.css';

const ConvertContainer: React.FC = () => {
  const [result, setResult] = useState<number | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleConvert = (amount: number, fromCurrency: string, toCurrency: string) => {
        setError(null);
        let conversionRate = 0;
        if (fromCurrency === 'GTQ' && toCurrency === 'USD') {
            conversionRate = 0.13; // Ejemplo de tasa de conversión
        }
        else if (fromCurrency === 'USD' && toCurrency === 'GTQ') {
            conversionRate = 7.75; // Ejemplo de tasa de conversión
        }
        else {
            setError('Moneda no soportada');
            setResult(null);
            return;
        }
        const convertedAmount = amount * conversionRate;
        setResult(parseFloat(convertedAmount.toFixed(2)));
    }
    return (
        <div className="convert-container">
            <ConvertForm onConvert={handleConvert} />
            <ConvertResult result={result} error={error} />
        </div>
    );
}
export default ConvertContainer;