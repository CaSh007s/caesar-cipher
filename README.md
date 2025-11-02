# Caesar Cipher Tool

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python](https://img.shields.io/badge/Python-3.x-blue.svg)](https://www.python.org/)
[![Flask](https://img.shields.io/badge/Flask-000000?style=flat&logo=flask&logoColor=white)](https://flask.palletsprojects.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

This project is a modern, interactive web-based implementation of the classic Caesar Cipher. What started as a simple cryptography exercise has been built out into a full-stack application to demonstrate the separation of concerns between a backend API and a dynamic, single-page frontend.

The application not only performs standard encryption and decryption but also includes a "smart" brute-force solver. This feature analyzes all possible decryptions and intelligently highlights the most likely correct message based on common English words, turning a simple script into a polished and user-friendly tool.

![Screenshot of the Caesar Cipher Tool](./assets/caesar-cipher.png)

---

📋 Table of Contents
--------------------

-   [Features]

-   [Tech Stack]

-   [Project Structure]

-   [Workflow Diagram]

-   [How to Run]

-   [License]

---

## 🚀 Features

This tool goes beyond a simple cipher script, offering a complete and interactive user experience:

* **Encrypt & Decrypt:** Encrypts plaintext messages with a given shift key or decrypts ciphertext back to plaintext.
* **Smart Brute Force:** Automatically decrypts a message using all 25 possible keys. It then analyzes the results and highlights the `>>> Best Guess <<<` by checking for common English words.
* **Clipboard Integration:** A "Copy" button to instantly copy the result to your clipboard.
* **Swap Function:** An "Swap" button (&#x21C5;) to move the output text back to the input field for further processing.
* **Clear Function:** A "Clear" button (&#x2715;) to reset the input and output fields.
* **Robust Logic:** Correctly preserves case (e.g., "Hello" -> "Khoor") and ignores punctuation, numbers, and spaces.

---

## 🛠️ Tech Stack

This project is built with modern web technologies:

* **Backend:** [Python](https://www.python.org/) with [Flask](https://flask.palletsprojects.com/)
* **Frontend:** HTML5, CSS3, and modern JavaScript (ES6+)
* **API:** A simple JSON-based API to handle `fetch` requests from the frontend.

---
📂 Project Structure
--------------------

The project is organized with a clean separation of concerns, keeping the frontend, backend, and business logic independent.

📂 Project Structure
--------------------

The project is organized with a clean separation of concerns, keeping the frontend, backend, and business logic independent.

```
caesar-cipher/
├── .gitignore             # Tells Git which files to ignore
├── README.md              # Project documentation (this file)
├── LICENSE.md             # MIT License file
├── requirements.txt       # Python dependencies (Flask)
│
├── app.py                 # Main Flask server (backend API)
├── cipher_logic.py        # Core Python logic for the cipher
│
├── static/                # Folder for frontend assets
│   ├── css/
│   │   └── style.css      # All application styles
│   └── js/
│       └── script.js      # All frontend interactivity
│
├── assets/                # All the pictures
│   └── caesar-cypher.png
│
└── templates/             # Folder for Flask's HTML templates
    └── index.html         # The single HTML page for the app

```
---

## 📈 Workflow Diagram

The diagram below shows how the frontend and backend communicate to process user requests.

```mermaid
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
```

---

⚙️ How to Run
-------------

To get this project running on your local machine, follow these steps. These instructions will guide you through cloning the project, setting up a clean Python environment, installing the required libraries, and starting the web server.

### 1\. Clone the Repository

This step downloads the project's code from GitHub to your computer.

```
git clone [https://github.com/CaSh007s/caesar-cipher.git](https://github.com/CaSh007s/caesar-cipher.git)
cd caesar-cipher

```

### 2\. Create and Activate a Virtual Environment

A virtual environment is a private sandbox for your Python project. It keeps the libraries you install (like Flask) separate from your main computer, preventing conflicts.

-   **On Mac/Linux**:

    ```
    # This creates a new folder named 'venv'
    python3 -m venv venv

    # This "activates" the environment. You'll see (venv) in your terminal.
    source venv/bin/activate

    ```

-   **On Windows**:

    ```
    # This creates a new folder named 'venv'
    python -m venv venv

    # This "activates" the environment. You'll see (venv) in your terminal.
    .\venv\Scripts\activate

    ```

### 3\. Install the Dependencies

This command reads the `requirements.txt` file and installs the one library this project needs: **Flask**.

```
pip install -r requirements.txt

```

### 4\. Run the Flask Application

This is the final step! This command starts the local web server. The `debug=True` setting means it will automatically reload if you make code changes.

```
python app.py

```

### 5\. Open in Your Browser

Once the server is running, your terminal will show a message like: `* Running on http://120.0.1:5000/`

Open that URL in your web browser, and you will see the application live!

---

📄 License
----------

This project is licensed under the MIT License - see the LICENSE.md file for details.

---
