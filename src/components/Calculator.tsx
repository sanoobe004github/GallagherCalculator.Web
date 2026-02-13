
import React, { useState } from 'react';
import { Calculator as CalcIcon, AlertCircle, PlusCircle, Maximize2, XCircle } from 'lucide-react';
import { executeCalculation, type CalculationRequest, type CalculationResponse } from '../services/api';
import './Calculator.css';

const Calculator: React.FC = () => {
    // --- State Management ---
    const [probA, setProbA] = useState<string>('');
    const [probB, setProbB] = useState<string>('');
    const [func, setFunc] = useState<number>(0); // 0 = Combined, 1 = Either
    const [result, setResult] = useState<CalculationResponse | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    // --- Handlers ---
    const handleClear = () => {
        setProbA('');
        setProbB('');
        setFunc(0);
        setResult(null);
        setError(null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setResult(null);

        const a = parseFloat(probA);
        const b = parseFloat(probB);

        // Validation
        if (isNaN(a) || a < 0 || a > 1) {
            setError('Probability A must be a valid number between 0 and 1.');
            return;
        }
        if (isNaN(b) || b < 0 || b > 1) {
            setError('Probability B must be a valid number between 0 and 1.');
            return;
        }

        setLoading(true);

        const request: CalculationRequest = {
            probabilityA: a,
            probabilityB: b,
            function: func,
        };

        try {
            const data = await executeCalculation(request);
            setResult(data);
            console.log('Calculation successful:', data);
        } catch (err: any) {
            setError(err.message || 'Failed to calculate.');
        } finally {
            setLoading(false);
        }
    };

    // --- Render ---
    return (
        <div className= "calculator-container" >
        <div className="calculator-card glass-effect" >

            {/* Header */ }
            < div className = "calculator-header" >
                <CalcIcon size={ 32 } className = "header-icon" />
                    <h2>Probability Calculator </h2>
                        </div>

    {/* Form */ }
    <form onSubmit={ handleSubmit } className = "calculator-form" >

        {/* Input: Probability A */ }
        < div className = "input-group" >
            <label htmlFor="probA" > Probability P(A) </label>
                < input
    type = "number"
    id = "probA"
    step = "0.01"
    min = "0"
    max = "1"
    placeholder = "0.0 - 1.0"
    value = { probA }
    onChange = {(e) => setProbA(e.target.value)}
required
    />
    </div>

{/* Input: Probability B */ }
<div className="input-group" >
    <label htmlFor="probB" > Probability P(B) </label>
        < input
type = "number"
id = "probB"
step = "0.01"
min = "0"
max = "1"
placeholder = "0.0 - 1.0"
value = { probB }
onChange = {(e) => setProbB(e.target.value)}
required
    />
    </div>

{/* Radio Group: Function Selection */ }
<div className="input-group" >
    <label>Function </label>
    < div className = "function-options" >

        {/* Option 0: CombinedWith */ }
        < label className = {`radio-option ${func === 0 ? 'active' : ''}`}>
            <input
                                    type="radio"
name = "function"
value = { 0}
checked = { func === 0}
onChange = {() => setFunc(0)}
                                />
    < div style = {{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Maximize2 size={ 16 } />
            < span > CombinedWith(P(A)P(B)) </span>
            </div>
            </label>

{/* Option 1: Either */ }
<label className={ `radio-option ${func === 1 ? 'active' : ''}` }>
    <input
                                    type="radio"
name = "function"
value = { 1}
checked = { func === 1}
onChange = {() => setFunc(1)}
                                />
    < div style = {{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <PlusCircle size={ 16 } />
            < span > Either(P(A) + P(B) - P(A)P(B)) </span>
            </div>
            </label>

            </div>
            </div>

{/* Error Message */ }
{
    error && (
        <div className="error-message" >
            <AlertCircle size={ 18 } />
                < span > { error } </span>
                </div>
                    )
}

{/* Action Buttons */ }
<div className="form-actions" >
    <button
                            type="button"
onClick = { handleClear }
className = "btn-secondary"
disabled = { loading }
    >
    <XCircle size={ 18 } /> Clear
        </button>
        < button
type = "submit"
className = "btn-primary"
disabled = { loading }
    >
    { loading? 'Calculating...': 'Calculate' }
    </button>
    </div>
    </form>

{/* Results Display */ }
{
    result && (
        <div className="result-display fade-in" >
            <h3>Result </h3>
            < div className = "result-value" > { result.result } </div>
                < p className = "result-desc" > { result.calculationDescription } </p>
                    </div>
                )
}

</div>
    </div>
    );
};

export default Calculator;