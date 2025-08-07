// Gas Laws Calculator JavaScript - Vintage Purple Theme

// Sidebar Functions
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    const mainContent = document.querySelector('.container-fluid');
    
    sidebar.classList.toggle('open');
    overlay.classList.toggle('show');
    
    if (window.innerWidth > 768) {
        mainContent.classList.toggle('shifted');
    }
}

function showTab(targetId, element) {
    // Hide all tabs
    const tabs = document.querySelectorAll('.tab-pane');
    tabs.forEach(tab => {
        tab.classList.remove('show', 'active');
    });
    
    // Show target tab
    const targetTab = document.getElementById(targetId);
    if (targetTab) {
        targetTab.classList.add('show', 'active');
    }
    
    // Update menu active state
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => item.classList.remove('active'));
    element.parentElement.classList.add('active');
    
    // Close sidebar on mobile after selection
    if (window.innerWidth <= 768) {
        toggleSidebar();
    }
}

// Close sidebar when clicking outside (for mobile)
document.addEventListener('click', function(event) {
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.getElementById('menuToggle');
    const overlay = document.getElementById('sidebarOverlay');
    
    if (!sidebar.contains(event.target) && !menuToggle.contains(event.target) && sidebar.classList.contains('open')) {
        if (window.innerWidth <= 768) {
            toggleSidebar();
        }
    }
});

// Constants for unit conversion
const PRESSURE_CONVERSIONS = {
    atm: 1.0,
    Pa: 101325.0,
    mmHg: 760.0,
    torr: 760.0,
    psi: 14.696,
    bar: 1.01325
};

// Gas constant R in different units
const GAS_CONSTANTS = {
    'atm': 0.08206, // L·atm/(mol·K)
    'Pa': 8.314,    // L·Pa/(mol·K)
    'mmHg': 62.364, // L·mmHg/(mol·K)
    'torr': 62.364, // L·torr/(mol·K)
    'psi': 1.206,   // L·psi/(mol·K)
    'bar': 0.08314  // L·bar/(mol·K)
};

// Utility functions
function convertPressureToAtm(value, unit) {
    return value / PRESSURE_CONVERSIONS[unit];
}

function convertPressureFromAtm(value, unit) {
    return value * PRESSURE_CONVERSIONS[unit];
}

function showResults(steps, result, error = false) {
    const resultsCard = document.getElementById('resultsCard');
    const calculationSteps = document.getElementById('calculationSteps');
    const finalResult = document.getElementById('finalResult');
    
    calculationSteps.innerHTML = '';
    finalResult.innerHTML = '';
    
    if (error) {
        finalResult.innerHTML = `<div class="error-result">${result}</div>`;
    } else {
        // Show calculation steps
        steps.forEach(step => {
            const stepDiv = document.createElement('div');
            stepDiv.className = 'calculation-step';
            stepDiv.innerHTML = step;
            calculationSteps.appendChild(stepDiv);
        });
        
        // Show final result
        finalResult.innerHTML = `<div class="final-result">${result}</div>`;
    }
    
    resultsCard.style.display = 'block';
    resultsCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function validateInputs(inputs) {
    for (let input of inputs) {
        if (input === null || input === undefined || input === '' || isNaN(input)) {
            return false;
        }
        if (parseFloat(input) < 0) {
            return false;
        }
    }
    return true;
}

function formatNumber(num, decimals = 4) {
    return parseFloat(num).toFixed(decimals);
}

// Ideal Gas Law Calculator: PV = nRT
function calculateIdealGas(calculate) {
    const pressure = document.getElementById('ideal-pressure').value;
    const pressureUnit = document.getElementById('ideal-pressure-unit').value;
    const volume = document.getElementById('ideal-volume').value;
    const moles = document.getElementById('ideal-moles').value;
    const temperature = document.getElementById('ideal-temperature').value;
    
    const R = GAS_CONSTANTS[pressureUnit];
    const steps = [];
    let result = '';
    
    try {
        switch(calculate) {
            case 'pressure':
                if (!validateInputs([volume, moles, temperature])) {
                    showResults([], 'Error: Por favor ingrese valores válidos para V, n y T', true);
                    return;
                }
                
                const P = (parseFloat(moles) * R * parseFloat(temperature)) / parseFloat(volume);
                
                steps.push(`Fórmula: PV = nRT → P = nRT/V`);
                steps.push(`Datos: n = ${moles} mol, R = ${R} L·${pressureUnit}/(mol·K), T = ${temperature} K, V = ${volume} L`);
                steps.push(`Sustitución: P = (${moles} × ${R} × ${temperature}) / ${volume}`);
                steps.push(`Cálculo: P = ${formatNumber(parseFloat(moles) * R * parseFloat(temperature))} / ${volume}`);
                
                result = `Presión = ${formatNumber(P)} ${pressureUnit}`;
                document.getElementById('ideal-pressure').value = formatNumber(P);
                break;
                
            case 'volume':
                if (!validateInputs([pressure, moles, temperature])) {
                    showResults([], 'Error: Por favor ingrese valores válidos para P, n y T', true);
                    return;
                }
                
                const V = (parseFloat(moles) * R * parseFloat(temperature)) / parseFloat(pressure);
                
                steps.push(`Fórmula: PV = nRT → V = nRT/P`);
                steps.push(`Datos: P = ${pressure} ${pressureUnit}, n = ${moles} mol, R = ${R} L·${pressureUnit}/(mol·K), T = ${temperature} K`);
                steps.push(`Sustitución: V = (${moles} × ${R} × ${temperature}) / ${pressure}`);
                steps.push(`Cálculo: V = ${formatNumber(parseFloat(moles) * R * parseFloat(temperature))} / ${pressure}`);
                
                result = `Volumen = ${formatNumber(V)} L`;
                document.getElementById('ideal-volume').value = formatNumber(V);
                break;
                
            case 'moles':
                if (!validateInputs([pressure, volume, temperature])) {
                    showResults([], 'Error: Por favor ingrese valores válidos para P, V y T', true);
                    return;
                }
                
                const n = (parseFloat(pressure) * parseFloat(volume)) / (R * parseFloat(temperature));
                
                steps.push(`Fórmula: PV = nRT → n = PV/RT`);
                steps.push(`Datos: P = ${pressure} ${pressureUnit}, V = ${volume} L, R = ${R} L·${pressureUnit}/(mol·K), T = ${temperature} K`);
                steps.push(`Sustitución: n = (${pressure} × ${volume}) / (${R} × ${temperature})`);
                steps.push(`Cálculo: n = ${formatNumber(parseFloat(pressure) * parseFloat(volume))} / ${formatNumber(R * parseFloat(temperature))}`);
                
                result = `Cantidad de sustancia = ${formatNumber(n)} mol`;
                document.getElementById('ideal-moles').value = formatNumber(n);
                break;
                
            case 'temperature':
                if (!validateInputs([pressure, volume, moles])) {
                    showResults([], 'Error: Por favor ingrese valores válidos para P, V y n', true);
                    return;
                }
                
                const T = (parseFloat(pressure) * parseFloat(volume)) / (parseFloat(moles) * R);
                
                steps.push(`Fórmula: PV = nRT → T = PV/nR`);
                steps.push(`Datos: P = ${pressure} ${pressureUnit}, V = ${volume} L, n = ${moles} mol, R = ${R} L·${pressureUnit}/(mol·K)`);
                steps.push(`Sustitución: T = (${pressure} × ${volume}) / (${moles} × ${R})`);
                steps.push(`Cálculo: T = ${formatNumber(parseFloat(pressure) * parseFloat(volume))} / ${formatNumber(parseFloat(moles) * R)}`);
                
                result = `Temperatura = ${formatNumber(T)} K`;
                document.getElementById('ideal-temperature').value = formatNumber(T);
                break;
        }
        
        showResults(steps, result);
        
    } catch (error) {
        showResults([], 'Error en el cálculo: ' + error.message, true);
    }
}

// Boyle's Law Calculator: P₁V₁ = P₂V₂
function calculateBoyle(calculate) {
    const p1 = document.getElementById('boyle-p1').value;
    const p1Unit = document.getElementById('boyle-p1-unit').value;
    const v1 = document.getElementById('boyle-v1').value;
    const p2 = document.getElementById('boyle-p2').value;
    const p2Unit = document.getElementById('boyle-p2-unit').value;
    const v2 = document.getElementById('boyle-v2').value;
    
    const steps = [];
    let result = '';
    
    try {
        switch(calculate) {
            case 'p1':
                if (!validateInputs([v1, p2, v2])) {
                    showResults([], 'Error: Por favor ingrese valores válidos para V₁, P₂ y V₂', true);
                    return;
                }
                
                // Convert P2 to same units as P1
                const p2_converted = convertPressureFromAtm(convertPressureToAtm(parseFloat(p2), p2Unit), p1Unit);
                const P1 = (p2_converted * parseFloat(v2)) / parseFloat(v1);
                
                steps.push(`Fórmula: P₁V₁ = P₂V₂ → P₁ = (P₂V₂)/V₁`);
                steps.push(`Datos: V₁ = ${v1} L, P₂ = ${p2} ${p2Unit} = ${formatNumber(p2_converted)} ${p1Unit}, V₂ = ${v2} L`);
                steps.push(`Sustitución: P₁ = (${formatNumber(p2_converted)} × ${v2}) / ${v1}`);
                steps.push(`Cálculo: P₁ = ${formatNumber(p2_converted * parseFloat(v2))} / ${v1}`);
                
                result = `P₁ = ${formatNumber(P1)} ${p1Unit}`;
                document.getElementById('boyle-p1').value = formatNumber(P1);
                break;
                
            case 'v1':
                if (!validateInputs([p1, p2, v2])) {
                    showResults([], 'Error: Por favor ingrese valores válidos para P₁, P₂ y V₂', true);
                    return;
                }
                
                const p1_atm = convertPressureToAtm(parseFloat(p1), p1Unit);
                const p2_atm = convertPressureToAtm(parseFloat(p2), p2Unit);
                const V1 = (p2_atm * parseFloat(v2)) / p1_atm;
                
                steps.push(`Fórmula: P₁V₁ = P₂V₂ → V₁ = (P₂V₂)/P₁`);
                steps.push(`Datos: P₁ = ${p1} ${p1Unit}, P₂ = ${p2} ${p2Unit}, V₂ = ${v2} L`);
                steps.push(`Conversión a atm: P₁ = ${formatNumber(p1_atm)} atm, P₂ = ${formatNumber(p2_atm)} atm`);
                steps.push(`Sustitución: V₁ = (${formatNumber(p2_atm)} × ${v2}) / ${formatNumber(p1_atm)}`);
                steps.push(`Cálculo: V₁ = ${formatNumber(p2_atm * parseFloat(v2))} / ${formatNumber(p1_atm)}`);
                
                result = `V₁ = ${formatNumber(V1)} L`;
                document.getElementById('boyle-v1').value = formatNumber(V1);
                break;
                
            case 'p2':
                if (!validateInputs([p1, v1, v2])) {
                    showResults([], 'Error: Por favor ingrese valores válidos para P₁, V₁ y V₂', true);
                    return;
                }
                
                const p1_converted = convertPressureFromAtm(convertPressureToAtm(parseFloat(p1), p1Unit), p2Unit);
                const P2 = (p1_converted * parseFloat(v1)) / parseFloat(v2);
                
                steps.push(`Fórmula: P₁V₁ = P₂V₂ → P₂ = (P₁V₁)/V₂`);
                steps.push(`Datos: P₁ = ${p1} ${p1Unit} = ${formatNumber(p1_converted)} ${p2Unit}, V₁ = ${v1} L, V₂ = ${v2} L`);
                steps.push(`Sustitución: P₂ = (${formatNumber(p1_converted)} × ${v1}) / ${v2}`);
                steps.push(`Cálculo: P₂ = ${formatNumber(p1_converted * parseFloat(v1))} / ${v2}`);
                
                result = `P₂ = ${formatNumber(P2)} ${p2Unit}`;
                document.getElementById('boyle-p2').value = formatNumber(P2);
                break;
                
            case 'v2':
                if (!validateInputs([p1, v1, p2])) {
                    showResults([], 'Error: Por favor ingrese valores válidos para P₁, V₁ y P₂', true);
                    return;
                }
                
                const p1_atm2 = convertPressureToAtm(parseFloat(p1), p1Unit);
                const p2_atm2 = convertPressureToAtm(parseFloat(p2), p2Unit);
                const V2 = (p1_atm2 * parseFloat(v1)) / p2_atm2;
                
                steps.push(`Fórmula: P₁V₁ = P₂V₂ → V₂ = (P₁V₁)/P₂`);
                steps.push(`Datos: P₁ = ${p1} ${p1Unit}, V₁ = ${v1} L, P₂ = ${p2} ${p2Unit}`);
                steps.push(`Conversión a atm: P₁ = ${formatNumber(p1_atm2)} atm, P₂ = ${formatNumber(p2_atm2)} atm`);
                steps.push(`Sustitución: V₂ = (${formatNumber(p1_atm2)} × ${v1}) / ${formatNumber(p2_atm2)}`);
                steps.push(`Cálculo: V₂ = ${formatNumber(p1_atm2 * parseFloat(v1))} / ${formatNumber(p2_atm2)}`);
                
                result = `V₂ = ${formatNumber(V2)} L`;
                document.getElementById('boyle-v2').value = formatNumber(V2);
                break;
        }
        
        showResults(steps, result);
        
    } catch (error) {
        showResults([], 'Error en el cálculo: ' + error.message, true);
    }
}

// Charles's Law Calculator: V₁/T₁ = V₂/T₂
function calculateCharles(calculate) {
    const v1 = document.getElementById('charles-v1').value;
    const t1 = document.getElementById('charles-t1').value;
    const v2 = document.getElementById('charles-v2').value;
    const t2 = document.getElementById('charles-t2').value;
    
    const steps = [];
    let result = '';
    
    try {
        switch(calculate) {
            case 'v1':
                if (!validateInputs([t1, v2, t2])) {
                    showResults([], 'Error: Por favor ingrese valores válidos para T₁, V₂ y T₂', true);
                    return;
                }
                
                const V1 = (parseFloat(v2) * parseFloat(t1)) / parseFloat(t2);
                
                steps.push(`Fórmula: V₁/T₁ = V₂/T₂ → V₁ = (V₂T₁)/T₂`);
                steps.push(`Datos: T₁ = ${t1} K, V₂ = ${v2} L, T₂ = ${t2} K`);
                steps.push(`Sustitución: V₁ = (${v2} × ${t1}) / ${t2}`);
                steps.push(`Cálculo: V₁ = ${formatNumber(parseFloat(v2) * parseFloat(t1))} / ${t2}`);
                
                result = `V₁ = ${formatNumber(V1)} L`;
                document.getElementById('charles-v1').value = formatNumber(V1);
                break;
                
            case 't1':
                if (!validateInputs([v1, v2, t2])) {
                    showResults([], 'Error: Por favor ingrese valores válidos para V₁, V₂ y T₂', true);
                    return;
                }
                
                const T1 = (parseFloat(v1) * parseFloat(t2)) / parseFloat(v2);
                
                steps.push(`Fórmula: V₁/T₁ = V₂/T₂ → T₁ = (V₁T₂)/V₂`);
                steps.push(`Datos: V₁ = ${v1} L, T₂ = ${t2} K, V₂ = ${v2} L`);
                steps.push(`Sustitución: T₁ = (${v1} × ${t2}) / ${v2}`);
                steps.push(`Cálculo: T₁ = ${formatNumber(parseFloat(v1) * parseFloat(t2))} / ${v2}`);
                
                result = `T₁ = ${formatNumber(T1)} K`;
                document.getElementById('charles-t1').value = formatNumber(T1);
                break;
                
            case 'v2':
                if (!validateInputs([v1, t1, t2])) {
                    showResults([], 'Error: Por favor ingrese valores válidos para V₁, T₁ y T₂', true);
                    return;
                }
                
                const V2 = (parseFloat(v1) * parseFloat(t2)) / parseFloat(t1);
                
                steps.push(`Fórmula: V₁/T₁ = V₂/T₂ → V₂ = (V₁T₂)/T₁`);
                steps.push(`Datos: V₁ = ${v1} L, T₂ = ${t2} K, T₁ = ${t1} K`);
                steps.push(`Sustitución: V₂ = (${v1} × ${t2}) / ${t1}`);
                steps.push(`Cálculo: V₂ = ${formatNumber(parseFloat(v1) * parseFloat(t2))} / ${t1}`);
                
                result = `V₂ = ${formatNumber(V2)} L`;
                document.getElementById('charles-v2').value = formatNumber(V2);
                break;
                
            case 't2':
                if (!validateInputs([v1, t1, v2])) {
                    showResults([], 'Error: Por favor ingrese valores válidos para V₁, T₁ y V₂', true);
                    return;
                }
                
                const T2 = (parseFloat(v2) * parseFloat(t1)) / parseFloat(v1);
                
                steps.push(`Fórmula: V₁/T₁ = V₂/T₂ → T₂ = (V₂T₁)/V₁`);
                steps.push(`Datos: V₂ = ${v2} L, T₁ = ${t1} K, V₁ = ${v1} L`);
                steps.push(`Sustitución: T₂ = (${v2} × ${t1}) / ${v1}`);
                steps.push(`Cálculo: T₂ = ${formatNumber(parseFloat(v2) * parseFloat(t1))} / ${v1}`);
                
                result = `T₂ = ${formatNumber(T2)} K`;
                document.getElementById('charles-t2').value = formatNumber(T2);
                break;
        }
        
        showResults(steps, result);
        
    } catch (error) {
        showResults([], 'Error en el cálculo: ' + error.message, true);
    }
}

// Gay-Lussac's Law Calculator: P₁/T₁ = P₂/T₂
function calculateGayLussac(calculate) {
    const p1 = document.getElementById('gay-p1').value;
    const p1Unit = document.getElementById('gay-p1-unit').value;
    const t1 = document.getElementById('gay-t1').value;
    const p2 = document.getElementById('gay-p2').value;
    const p2Unit = document.getElementById('gay-p2-unit').value;
    const t2 = document.getElementById('gay-t2').value;
    
    const steps = [];
    let result = '';
    
    try {
        switch(calculate) {
            case 'p1':
                if (!validateInputs([t1, p2, t2])) {
                    showResults([], 'Error: Por favor ingrese valores válidos para T₁, P₂ y T₂', true);
                    return;
                }
                
                const p2_converted = convertPressureFromAtm(convertPressureToAtm(parseFloat(p2), p2Unit), p1Unit);
                const P1 = (p2_converted * parseFloat(t1)) / parseFloat(t2);
                
                steps.push(`Fórmula: P₁/T₁ = P₂/T₂ → P₁ = (P₂T₁)/T₂`);
                steps.push(`Datos: T₁ = ${t1} K, P₂ = ${p2} ${p2Unit} = ${formatNumber(p2_converted)} ${p1Unit}, T₂ = ${t2} K`);
                steps.push(`Sustitución: P₁ = (${formatNumber(p2_converted)} × ${t1}) / ${t2}`);
                steps.push(`Cálculo: P₁ = ${formatNumber(p2_converted * parseFloat(t1))} / ${t2}`);
                
                result = `P₁ = ${formatNumber(P1)} ${p1Unit}`;
                document.getElementById('gay-p1').value = formatNumber(P1);
                break;
                
            case 't1':
                if (!validateInputs([p1, p2, t2])) {
                    showResults([], 'Error: Por favor ingrese valores válidos para P₁, P₂ y T₂', true);
                    return;
                }
                
                const p1_atm = convertPressureToAtm(parseFloat(p1), p1Unit);
                const p2_atm = convertPressureToAtm(parseFloat(p2), p2Unit);
                const T1 = (p1_atm * parseFloat(t2)) / p2_atm;
                
                steps.push(`Fórmula: P₁/T₁ = P₂/T₂ → T₁ = (P₁T₂)/P₂`);
                steps.push(`Datos: P₁ = ${p1} ${p1Unit}, P₂ = ${p2} ${p2Unit}, T₂ = ${t2} K`);
                steps.push(`Conversión a atm: P₁ = ${formatNumber(p1_atm)} atm, P₂ = ${formatNumber(p2_atm)} atm`);
                steps.push(`Sustitución: T₁ = (${formatNumber(p1_atm)} × ${t2}) / ${formatNumber(p2_atm)}`);
                steps.push(`Cálculo: T₁ = ${formatNumber(p1_atm * parseFloat(t2))} / ${formatNumber(p2_atm)}`);
                
                result = `T₁ = ${formatNumber(T1)} K`;
                document.getElementById('gay-t1').value = formatNumber(T1);
                break;
                
            case 'p2':
                if (!validateInputs([p1, t1, t2])) {
                    showResults([], 'Error: Por favor ingrese valores válidos para P₁, T₁ y T₂', true);
                    return;
                }
                
                const p1_converted = convertPressureFromAtm(convertPressureToAtm(parseFloat(p1), p1Unit), p2Unit);
                const P2 = (p1_converted * parseFloat(t2)) / parseFloat(t1);
                
                steps.push(`Fórmula: P₁/T₁ = P₂/T₂ → P₂ = (P₁T₂)/T₁`);
                steps.push(`Datos: P₁ = ${p1} ${p1Unit} = ${formatNumber(p1_converted)} ${p2Unit}, T₂ = ${t2} K, T₁ = ${t1} K`);
                steps.push(`Sustitución: P₂ = (${formatNumber(p1_converted)} × ${t2}) / ${t1}`);
                steps.push(`Cálculo: P₂ = ${formatNumber(p1_converted * parseFloat(t2))} / ${t1}`);
                
                result = `P₂ = ${formatNumber(P2)} ${p2Unit}`;
                document.getElementById('gay-p2').value = formatNumber(P2);
                break;
                
            case 't2':
                if (!validateInputs([p1, t1, p2])) {
                    showResults([], 'Error: Por favor ingrese valores válidos para P₁, T₁ y P₂', true);
                    return;
                }
                
                const p1_atm2 = convertPressureToAtm(parseFloat(p1), p1Unit);
                const p2_atm2 = convertPressureToAtm(parseFloat(p2), p2Unit);
                const T2 = (p2_atm2 * parseFloat(t1)) / p1_atm2;
                
                steps.push(`Fórmula: P₁/T₁ = P₂/T₂ → T₂ = (P₂T₁)/P₁`);
                steps.push(`Datos: P₂ = ${p2} ${p2Unit}, T₁ = ${t1} K, P₁ = ${p1} ${p1Unit}`);
                steps.push(`Conversión a atm: P₁ = ${formatNumber(p1_atm2)} atm, P₂ = ${formatNumber(p2_atm2)} atm`);
                steps.push(`Sustitución: T₂ = (${formatNumber(p2_atm2)} × ${t1}) / ${formatNumber(p1_atm2)}`);
                steps.push(`Cálculo: T₂ = ${formatNumber(p2_atm2 * parseFloat(t1))} / ${formatNumber(p1_atm2)}`);
                
                result = `T₂ = ${formatNumber(T2)} K`;
                document.getElementById('gay-t2').value = formatNumber(T2);
                break;
        }
        
        showResults(steps, result);
        
    } catch (error) {
        showResults([], 'Error en el cálculo: ' + error.message, true);
    }
}

// Avogadro's Law Calculator: V₁/n₁ = V₂/n₂
function calculateAvogadro(calculate) {
    const v1 = document.getElementById('avogadro-v1').value;
    const n1 = document.getElementById('avogadro-n1').value;
    const v2 = document.getElementById('avogadro-v2').value;
    const n2 = document.getElementById('avogadro-n2').value;
    
    const steps = [];
    let result = '';
    
    try {
        switch(calculate) {
            case 'v1':
                if (!validateInputs([n1, v2, n2])) {
                    showResults([], 'Error: Por favor ingrese valores válidos para n₁, V₂ y n₂', true);
                    return;
                }
                
                const V1 = (parseFloat(v2) * parseFloat(n1)) / parseFloat(n2);
                
                steps.push(`Fórmula: V₁/n₁ = V₂/n₂ → V₁ = (V₂n₁)/n₂`);
                steps.push(`Datos: n₁ = ${n1} mol, V₂ = ${v2} L, n₂ = ${n2} mol`);
                steps.push(`Sustitución: V₁ = (${v2} × ${n1}) / ${n2}`);
                steps.push(`Cálculo: V₁ = ${formatNumber(parseFloat(v2) * parseFloat(n1))} / ${n2}`);
                
                result = `V₁ = ${formatNumber(V1)} L`;
                document.getElementById('avogadro-v1').value = formatNumber(V1);
                break;
                
            case 'n1':
                if (!validateInputs([v1, v2, n2])) {
                    showResults([], 'Error: Por favor ingrese valores válidos para V₁, V₂ y n₂', true);
                    return;
                }
                
                const N1 = (parseFloat(v1) * parseFloat(n2)) / parseFloat(v2);
                
                steps.push(`Fórmula: V₁/n₁ = V₂/n₂ → n₁ = (V₁n₂)/V₂`);
                steps.push(`Datos: V₁ = ${v1} L, n₂ = ${n2} mol, V₂ = ${v2} L`);
                steps.push(`Sustitución: n₁ = (${v1} × ${n2}) / ${v2}`);
                steps.push(`Cálculo: n₁ = ${formatNumber(parseFloat(v1) * parseFloat(n2))} / ${v2}`);
                
                result = `n₁ = ${formatNumber(N1)} mol`;
                document.getElementById('avogadro-n1').value = formatNumber(N1);
                break;
                
            case 'v2':
                if (!validateInputs([v1, n1, n2])) {
                    showResults([], 'Error: Por favor ingrese valores válidos para V₁, n₁ y n₂', true);
                    return;
                }
                
                const V2 = (parseFloat(v1) * parseFloat(n2)) / parseFloat(n1);
                
                steps.push(`Fórmula: V₁/n₁ = V₂/n₂ → V₂ = (V₁n₂)/n₁`);
                steps.push(`Datos: V₁ = ${v1} L, n₂ = ${n2} mol, n₁ = ${n1} mol`);
                steps.push(`Sustitución: V₂ = (${v1} × ${n2}) / ${n1}`);
                steps.push(`Cálculo: V₂ = ${formatNumber(parseFloat(v1) * parseFloat(n2))} / ${n1}`);
                
                result = `V₂ = ${formatNumber(V2)} L`;
                document.getElementById('avogadro-v2').value = formatNumber(V2);
                break;
                
            case 'n2':
                if (!validateInputs([v1, n1, v2])) {
                    showResults([], 'Error: Por favor ingrese valores válidos para V₁, n₁ y V₂', true);
                    return;
                }
                
                const N2 = (parseFloat(v2) * parseFloat(n1)) / parseFloat(v1);
                
                steps.push(`Fórmula: V₁/n₁ = V₂/n₂ → n₂ = (V₂n₁)/V₁`);
                steps.push(`Datos: V₂ = ${v2} L, n₁ = ${n1} mol, V₁ = ${v1} L`);
                steps.push(`Sustitución: n₂ = (${v2} × ${n1}) / ${v1}`);
                steps.push(`Cálculo: n₂ = ${formatNumber(parseFloat(v2) * parseFloat(n1))} / ${v1}`);
                
                result = `n₂ = ${formatNumber(N2)} mol`;
                document.getElementById('avogadro-n2').value = formatNumber(N2);
                break;
        }
        
        showResults(steps, result);
        
    } catch (error) {
        showResults([], 'Error en el cálculo: ' + error.message, true);
    }
}

// Combined Gas Law Calculator: (P₁V₁)/T₁ = (P₂V₂)/T₂
function calculateCombined(calculate) {
    const p1 = document.getElementById('combined-p1').value;
    const p1Unit = document.getElementById('combined-p1-unit').value;
    const v1 = document.getElementById('combined-v1').value;
    const t1 = document.getElementById('combined-t1').value;
    const p2 = document.getElementById('combined-p2').value;
    const p2Unit = document.getElementById('combined-p2-unit').value;
    const v2 = document.getElementById('combined-v2').value;
    const t2 = document.getElementById('combined-t2').value;
    
    const steps = [];
    let result = '';
    
    try {
        switch(calculate) {
            case 'p1':
                if (!validateInputs([v1, t1, p2, v2, t2])) {
                    showResults([], 'Error: Por favor ingrese valores válidos para V₁, T₁, P₂, V₂ y T₂', true);
                    return;
                }
                
                const p2_atm = convertPressureToAtm(parseFloat(p2), p2Unit);
                const P1_atm = (p2_atm * parseFloat(v2) * parseFloat(t1)) / (parseFloat(v1) * parseFloat(t2));
                const P1 = convertPressureFromAtm(P1_atm, p1Unit);
                
                steps.push(`Fórmula: (P₁V₁)/T₁ = (P₂V₂)/T₂ → P₁ = (P₂V₂T₁)/(V₁T₂)`);
                steps.push(`Datos: V₁ = ${v1} L, T₁ = ${t1} K, P₂ = ${p2} ${p2Unit}, V₂ = ${v2} L, T₂ = ${t2} K`);
                steps.push(`Conversión: P₂ = ${formatNumber(p2_atm)} atm`);
                steps.push(`Sustitución: P₁ = (${formatNumber(p2_atm)} × ${v2} × ${t1}) / (${v1} × ${t2})`);
                steps.push(`Cálculo: P₁ = ${formatNumber(p2_atm * parseFloat(v2) * parseFloat(t1))} / ${formatNumber(parseFloat(v1) * parseFloat(t2))}`);
                steps.push(`P₁ = ${formatNumber(P1_atm)} atm = ${formatNumber(P1)} ${p1Unit}`);
                
                result = `P₁ = ${formatNumber(P1)} ${p1Unit}`;
                document.getElementById('combined-p1').value = formatNumber(P1);
                break;
                
            case 'v1':
                if (!validateInputs([p1, t1, p2, v2, t2])) {
                    showResults([], 'Error: Por favor ingrese valores válidos para P₁, T₁, P₂, V₂ y T₂', true);
                    return;
                }
                
                const p1_atm = convertPressureToAtm(parseFloat(p1), p1Unit);
                const p2_atm2 = convertPressureToAtm(parseFloat(p2), p2Unit);
                const V1 = (p2_atm2 * parseFloat(v2) * parseFloat(t1)) / (p1_atm * parseFloat(t2));
                
                steps.push(`Fórmula: (P₁V₁)/T₁ = (P₂V₂)/T₂ → V₁ = (P₂V₂T₁)/(P₁T₂)`);
                steps.push(`Datos: P₁ = ${p1} ${p1Unit}, T₁ = ${t1} K, P₂ = ${p2} ${p2Unit}, V₂ = ${v2} L, T₂ = ${t2} K`);
                steps.push(`Conversión: P₁ = ${formatNumber(p1_atm)} atm, P₂ = ${formatNumber(p2_atm2)} atm`);
                steps.push(`Sustitución: V₁ = (${formatNumber(p2_atm2)} × ${v2} × ${t1}) / (${formatNumber(p1_atm)} × ${t2})`);
                steps.push(`Cálculo: V₁ = ${formatNumber(p2_atm2 * parseFloat(v2) * parseFloat(t1))} / ${formatNumber(p1_atm * parseFloat(t2))}`);
                
                result = `V₁ = ${formatNumber(V1)} L`;
                document.getElementById('combined-v1').value = formatNumber(V1);
                break;
                
            case 't1':
                if (!validateInputs([p1, v1, p2, v2, t2])) {
                    showResults([], 'Error: Por favor ingrese valores válidos para P₁, V₁, P₂, V₂ y T₂', true);
                    return;
                }
                
                const p1_atm3 = convertPressureToAtm(parseFloat(p1), p1Unit);
                const p2_atm3 = convertPressureToAtm(parseFloat(p2), p2Unit);
                const T1 = (p1_atm3 * parseFloat(v1) * parseFloat(t2)) / (p2_atm3 * parseFloat(v2));
                
                steps.push(`Fórmula: (P₁V₁)/T₁ = (P₂V₂)/T₂ → T₁ = (P₁V₁T₂)/(P₂V₂)`);
                steps.push(`Datos: P₁ = ${p1} ${p1Unit}, V₁ = ${v1} L, P₂ = ${p2} ${p2Unit}, V₂ = ${v2} L, T₂ = ${t2} K`);
                steps.push(`Conversión: P₁ = ${formatNumber(p1_atm3)} atm, P₂ = ${formatNumber(p2_atm3)} atm`);
                steps.push(`Sustitución: T₁ = (${formatNumber(p1_atm3)} × ${v1} × ${t2}) / (${formatNumber(p2_atm3)} × ${v2})`);
                steps.push(`Cálculo: T₁ = ${formatNumber(p1_atm3 * parseFloat(v1) * parseFloat(t2))} / ${formatNumber(p2_atm3 * parseFloat(v2))}`);
                
                result = `T₁ = ${formatNumber(T1)} K`;
                document.getElementById('combined-t1').value = formatNumber(T1);
                break;
                
            case 'p2':
                if (!validateInputs([p1, v1, t1, v2, t2])) {
                    showResults([], 'Error: Por favor ingrese valores válidos para P₁, V₁, T₁, V₂ y T₂', true);
                    return;
                }
                
                const p1_atm4 = convertPressureToAtm(parseFloat(p1), p1Unit);
                const P2_atm = (p1_atm4 * parseFloat(v1) * parseFloat(t2)) / (parseFloat(v2) * parseFloat(t1));
                const P2 = convertPressureFromAtm(P2_atm, p2Unit);
                
                steps.push(`Fórmula: (P₁V₁)/T₁ = (P₂V₂)/T₂ → P₂ = (P₁V₁T₂)/(V₂T₁)`);
                steps.push(`Datos: P₁ = ${p1} ${p1Unit}, V₁ = ${v1} L, T₁ = ${t1} K, V₂ = ${v2} L, T₂ = ${t2} K`);
                steps.push(`Conversión: P₁ = ${formatNumber(p1_atm4)} atm`);
                steps.push(`Sustitución: P₂ = (${formatNumber(p1_atm4)} × ${v1} × ${t2}) / (${v2} × ${t1})`);
                steps.push(`Cálculo: P₂ = ${formatNumber(p1_atm4 * parseFloat(v1) * parseFloat(t2))} / ${formatNumber(parseFloat(v2) * parseFloat(t1))}`);
                steps.push(`P₂ = ${formatNumber(P2_atm)} atm = ${formatNumber(P2)} ${p2Unit}`);
                
                result = `P₂ = ${formatNumber(P2)} ${p2Unit}`;
                document.getElementById('combined-p2').value = formatNumber(P2);
                break;
                
            case 'v2':
                if (!validateInputs([p1, v1, t1, p2, t2])) {
                    showResults([], 'Error: Por favor ingrese valores válidos para P₁, V₁, T₁, P₂ y T₂', true);
                    return;
                }
                
                const p1_atm5 = convertPressureToAtm(parseFloat(p1), p1Unit);
                const p2_atm5 = convertPressureToAtm(parseFloat(p2), p2Unit);
                const V2 = (p1_atm5 * parseFloat(v1) * parseFloat(t2)) / (p2_atm5 * parseFloat(t1));
                
                steps.push(`Fórmula: (P₁V₁)/T₁ = (P₂V₂)/T₂ → V₂ = (P₁V₁T₂)/(P₂T₁)`);
                steps.push(`Datos: P₁ = ${p1} ${p1Unit}, V₁ = ${v1} L, T₁ = ${t1} K, P₂ = ${p2} ${p2Unit}, T₂ = ${t2} K`);
                steps.push(`Conversión: P₁ = ${formatNumber(p1_atm5)} atm, P₂ = ${formatNumber(p2_atm5)} atm`);
                steps.push(`Sustitución: V₂ = (${formatNumber(p1_atm5)} × ${v1} × ${t2}) / (${formatNumber(p2_atm5)} × ${t1})`);
                steps.push(`Cálculo: V₂ = ${formatNumber(p1_atm5 * parseFloat(v1) * parseFloat(t2))} / ${formatNumber(p2_atm5 * parseFloat(t1))}`);
                
                result = `V₂ = ${formatNumber(V2)} L`;
                document.getElementById('combined-v2').value = formatNumber(V2);
                break;
                
            case 't2':
                if (!validateInputs([p1, v1, t1, p2, v2])) {
                    showResults([], 'Error: Por favor ingrese valores válidos para P₁, V₁, T₁, P₂ y V₂', true);
                    return;
                }
                
                const p1_atm6 = convertPressureToAtm(parseFloat(p1), p1Unit);
                const p2_atm6 = convertPressureToAtm(parseFloat(p2), p2Unit);
                const T2 = (p2_atm6 * parseFloat(v2) * parseFloat(t1)) / (p1_atm6 * parseFloat(v1));
                
                steps.push(`Fórmula: (P₁V₁)/T₁ = (P₂V₂)/T₂ → T₂ = (P₂V₂T₁)/(P₁V₁)`);
                steps.push(`Datos: P₁ = ${p1} ${p1Unit}, V₁ = ${v1} L, T₁ = ${t1} K, P₂ = ${p2} ${p2Unit}, V₂ = ${v2} L`);
                steps.push(`Conversión: P₁ = ${formatNumber(p1_atm6)} atm, P₂ = ${formatNumber(p2_atm6)} atm`);
                steps.push(`Sustitución: T₂ = (${formatNumber(p2_atm6)} × ${v2} × ${t1}) / (${formatNumber(p1_atm6)} × ${v1})`);
                steps.push(`Cálculo: T₂ = ${formatNumber(p2_atm6 * parseFloat(v2) * parseFloat(t1))} / ${formatNumber(p1_atm6 * parseFloat(v1))}`);
                
                result = `T₂ = ${formatNumber(T2)} K`;
                document.getElementById('combined-t2').value = formatNumber(T2);
                break;
        }
        
        showResults(steps, result);
        
    } catch (error) {
        showResults([], 'Error en el cálculo: ' + error.message, true);
    }
}

// Event listeners for real-time validation
document.addEventListener('DOMContentLoaded', function() {
    // Add input event listeners for validation
    const inputs = document.querySelectorAll('input[type="number"]');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.value && (isNaN(this.value) || parseFloat(this.value) < 0)) {
                this.style.borderColor = '#dc3545';
                this.style.boxShadow = '0 0 0 0.2rem rgba(220, 53, 69, 0.25)';
            } else {
                this.style.borderColor = '#ced4da';
                this.style.boxShadow = 'none';
            }
        });
    });
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.key === 'Enter') {
            const activeTab = document.querySelector('.tab-pane.active');
            if (activeTab) {
                const buttons = activeTab.querySelectorAll('button[onclick]');
                if (buttons.length > 0) {
                    buttons[0].click();
                }
            }
        }
    });
});
