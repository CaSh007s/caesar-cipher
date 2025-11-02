Caesar Cipher Tool

This project is a modern, interactive web-based implementation of the classic Caesar Cipher. What started as a simple cryptography exercise has been built out into a full-stack application to demonstrate the separation of concerns between a backend API and a dynamic, single-page frontend.

The application not only performs standard encryption and decryption but also includes a "smart" brute-force solver. This feature analyzes all possible decryptions and intelligently highlights the most likely correct message based on common English words, turning a simple script into a polished and user-friendly tool.

📋 Table of Contents

Features

Tech Stack

Workflow Diagram

How to Run

License

🚀 Features

This tool goes beyond a simple cipher script, offering a complete and interactive user experience:

Encrypt & Decrypt: Encrypts plaintext messages with a given shift key or decrypts ciphertext back to plaintext.

Smart Brute Force: Automatically decrypts a message using all 25 possible keys. It then analyzes the results and highlights the >>> Best Guess <<< by checking for common English words.

Clipboard Integration: A "Copy" button to instantly copy the result to your clipboard.

Swap Function: An "Swap" button ($\rightleftarrows$) to move the output text back to the input field for further processing.

Clear Function: A "Clear" button ($\times$) to reset the input and output fields.

Robust Logic: Correctly preserves case (e.g., "Hello" -> "Khoor") and ignores punctuation, numbers, and spaces.

🛠️ Tech Stack

This project is built with modern web technologies:

Backend: Python with Flask

Frontend: HTML5, CSS3, and modern JavaScript (ES6+)

API: A simple JSON-based API to handle fetch requests from the frontend.

📈 Workflow Diagram

The diagram below shows how the frontend and backend communicate to process user requests.

sequenceDiagram
    participant User (Browser)
    participant Frontend (script.js)
    participant Backend (app.py)
    participant Logic (cipher_logic.py)

    Note over User (Browser), Frontend (script.js): Initial Page Load
    User (Browser)->>Backend (app.py): HTTP GET /
    Backend (app.py)->>User (Browser): Serves templates/index.html

    %% --- Main Process Request ---
    alt Encrypt/Decrypt Request
        User (Browser)->>Frontend (script.js): Clicks "Process Text"
        Frontend (script.js)->>Frontend (script.js): Gathers (text, shift, mode)
        Frontend (script.js)->>Backend (app.py): POST /process (with JSON)
        
        activate Backend (app.py)
        Backend (app.py)->>Logic (cipher_logic.py): Calls process_text(text, shift, mode)
        activate Logic (cipher_logic.py)
        Logic (cipher_logic.py)-->>Backend (app.py): Returns processed_text
        deactivate Logic (cipher_logic.py)
        
        Backend (app.py)->>Frontend (script.js): JSON Response {'result': ...}
        deactivate Backend (app.py)
        
        Frontend (script.js)->>User (Browser): Updates outputDisplay with result
    
    %% --- Brute Force Request ---
    else Brute Force Request
        User (Browser)->>Frontend (script.js): Clicks "Brute Force"
        Frontend (script.js)->>Frontend (script.js): Gathers (text)
        Frontend (script.js)->>Backend (app.py): POST /brute-force (with JSON)
        
        activate Backend (app.py)
        Backend (app.py)->>Logic (cipher_logic.py): Calls brute_force(text)
        activate Logic (cipher_logic.py)
        Logic (cipher_logic.py)->>Logic (cipher_logic.py): (Analyzes all 25 keys)
        Logic (cipher_logic.py)-->>Backend (app.py): Returns (results, best_guess)
        deactivate Logic (cipher_logic.py)
        
        Backend (app.py)->>Frontend (script.js): JSON Response {'results': ..., 'best_guess': ...}
        deactivate Backend (app.py)
        
        Frontend (script.js)->>Frontend (script.js): Formats output, highlights best guess
        Frontend (script.js)->>User (Browser): Updates outputDisplay with all results
    end


⚙️ How to Run

To run this project locally, follow these steps:

Clone the repository:

git clone [https://github.com/your-username/caesar-cipher.git](https://github.com/your-username/caesar-cipher.git)
cd caesar-cipher


Create and activate a virtual environment:

On Mac/Linux:

python3 -m venv venv
source vVenv/bin/activate


On Windows:

python -m venv venv
.\venv\Scripts\activate


Install the dependencies:

pip install -r requirements.txt


Run the Flask application:

python app.py


Open in your browser:
Navigate to http://127.0.0.1:5000/ to use the application.

📄 License

This project is licensed under the MIT License - see the LICENSE.md file (you can create this file) for details.