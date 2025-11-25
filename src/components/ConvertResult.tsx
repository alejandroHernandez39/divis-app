// Resultado de la conversión de divisas
import React from 'react';
import './ConvertResult.css';
interface ConvertResultProps {
    result: number | null;
    error: string | null;
}
const ConvertResult: React.FC<ConvertResultProps> = ({ result, error }) => {
    return (
        <div className="convert-result">
            {error && <p className="error">{error}</p>}
            {result !== null && !error && (
                <p className="success">Resultado de la conversión: {result}</p>
            )}
        </div>
    );
}
export default ConvertResult;