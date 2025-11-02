from flask import Flask, render_template, request, jsonify
from cipher_logic import process_text, brute_force

# Initialize the Flask app
app = Flask(__name__)

@app.route('/')
def index():
    """
    Serves the main HTML page.
    """
    return render_template('index.html')

@app.route('/process', methods=['POST'])
def process_request():
    """
    Handles the API request from the frontend.
    """
    try:
        data = request.get_json()
        text = data.get('text')
        shift = int(data.get('shift'))
        mode = data.get('mode') 

        if not text:
            return jsonify({'error': 'No text provided'}), 400

        result = process_text(text, shift, mode)
        return jsonify({'result': result})

    except ValueError:
        return jsonify({'error': 'Invalid shift value. Must be an integer.'}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/brute-force', methods=['POST'])
def brute_force_request():
    """
    Handles the brute-force API request.
    """
    try:
        data = request.get_json()
        text = data.get('text')

        if not text:
            return jsonify({'error': 'No text provided'}), 400

        # This part is perfect
        results, best_guess = brute_force(text)
        
        # This part is also perfect
        return jsonify({'results': results, 'best_guess': best_guess})

    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)