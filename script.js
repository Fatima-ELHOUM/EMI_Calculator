
function runEMICalculator() {
    
    const P = parseFloat(document.getElementById('principalAmount').value);
    const annualRate = parseFloat(document.getElementById('annualRate').value);
    const N = parseInt(document.getElementById('loanTenure').value);

    if (isNaN(P) || isNaN(annualRate) || isNaN(N) || P <= 0 || annualRate <= 0 || N <= 0) {
        alert("Please provide valid positive numbers for all fields. 🚀");
        return;
    }

    const R = (annualRate / 12) / 100;

    const powerPart = Math.pow(1 + R, N);
    const emi = (P * R * powerPart) / (powerPart - 1);

    const resultBox = document.getElementById('resultDisplay');
    const emiValue = document.getElementById('emiValue');

    emiValue.textContent = "$" + emi.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    resultBox.classList.remove('hidden');
}