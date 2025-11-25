//Formulario de conversión de divisas
import React, { useState } from 'react';
import './ConvertForm.css';
interface ConvertFormProps {
    onConvert: (amount: number, fromCurrency: string, toCurrency: string) => void;
}
const ConvertForm: React.FC<ConvertFormProps> = ({ onConvert }) => {
    const [amount, setAmount] = useState<number>(0);
    const [fromCurrency, setFromCurrency] = useState<string>('GTQ');
    const [toCurrency, setToCurrency] = useState<string>('USD');
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onConvert(amount, fromCurrency, toCurrency);
    }
    return (
        <form className="convert-form" onSubmit={handleSubmit}>
            <label>
                Monto:
                <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(parseFloat(e.target.value))}
                    required
                    min="0"
                    step="0.01"
                />
            </label>
            <label>
                De:
                <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
                    <option value="GTQ">Quetzales (GTQ)</option>
                    <option value="USD">Dólares (USD)</option>
                </select>
            </label>
            <label>
                A:
                <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
                    <option value="USD">Dólares (USD)</option>
                    <option value="GTQ">Quetzales (GTQ)</option>
                </select>
            </label>
            <button type="submit">Convertir</button>
        </form>
    );
}
export default ConvertForm;