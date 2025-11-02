document.addEventListener("DOMContentLoaded", function() {

    // 1. Get references to ALL elements
    const textInput = document.getElementById("text-input");
    const shiftKey = document.getElementById("shift-key");
    const processButton = document.getElementById("process-button");
    const outputDisplay = document.getElementById("output-display");
    const bruteForceButton = document.getElementById("brute-force-button");
    const copyButton = document.getElementById("copy-button");
    const swapButton = document.getElementById("swap-button");
    const clearButton = document.getElementById("clear-button");

    // 2. Add ALL event listeners
    processButton.addEventListener("click", function() {
        handleProcessRequest();
    });

    bruteForceButton.addEventListener("click", function() {
        handleBruteForceRequest();
    });
    
    copyButton.addEventListener("click", function() {
        const textToCopy = outputDisplay.textContent;
        
        if (!textToCopy || textToCopy.includes("Your result will appear here...")) {
            return; // Do nothing if it's empty or is the placeholder
        }

        navigator.clipboard.writeText(textToCopy).then(() => {
            // Success! Give user feedback
            const originalText = copyButton.textContent;
            copyButton.textContent = "Copied!";
            
            // Change it back after 2 seconds
            setTimeout(() => {
                copyButton.textContent = originalText;
            }, 2000);

        }).catch(err => {
            console.error("Could not copy text: ", err);
        });
    });
    
    swapButton.addEventListener("click", function() {
        const inputText = textInput.value;
        const outputText = outputDisplay.textContent;

        if (outputText && !outputText.includes("Your result will appear here...")) {
            // Perform the swap
            textInput.value = outputText;
            outputDisplay.textContent = ""; // Clear the output
        }
    });

    clearButton.addEventListener("click", function() {
        textInput.value = "";
        outputDisplay.textContent = "";
    });

    // 3. Process function.
    async function handleProcessRequest() {
        const text = textInput.value;
        const shift = parseInt(shiftKey.value, 10);
        const mode = document.querySelector('input[name="mode"]:checked').value;

        // Validation
        if (text.trim() === "") {
            outputDisplay.textContent = "Error: Please enter some text.";
            return;
        }
        if (isNaN(shift) || shift < 1 || shift > 25) {
            outputDisplay.textContent = "Error: Shift key must be a number between 1 and 25.";
            return;
        }

        const data = {
            text: text,
            shift: shift,
            mode: mode
        };

        try {
            const response = await fetch('/process', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            const resultData = await response.json();
            if (response.ok) {
                outputDisplay.textContent = resultData.result;
            } else {
                outputDisplay.textContent = `Error: ${resultData.error}`;
            }
        } catch (error) {
            console.error("Fetch Error:", error);
            outputDisplay.textContent = "Error: Could not connect to the server.";
        }
    }

    // 4. Brute Force function.
    async function handleBruteForceRequest() {
        const text = textInput.value;

        if (text.trim() === "") {
            outputDisplay.textContent = "Error: Please enter some text to brute force.";
            return;
        }

        const data = { text: text };

        try {
            const response = await fetch('/brute-force', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            const resultData = await response.json();

            if (response.ok) {
                // This is the new formatting logic
                let formattedOutput = "--- Brute Force Results ---\n\n";
                const bestGuess = resultData.best_guess;

                for (const key in resultData.results) {
                    const line = `${key}: ${resultData.results[key]}`;
                    
                    if (key === bestGuess) {
                        formattedOutput += `>>> ${line} <<< (Best Guess)\n`;
                    } else {
                        formattedOutput += `${line}\n`;
                    }
                }
                outputDisplay.textContent = formattedOutput;
            } else {
                outputDisplay.textContent = `Error: ${resultData.error}`;
            }
        } catch (error) {
            console.error("Fetch Error:", error);
            outputDisplay.textContent = "Error: Could not connect to the server.";
        }
    }

});