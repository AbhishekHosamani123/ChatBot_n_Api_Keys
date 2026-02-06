from flask import Flask, request, jsonify, send_from_directory
import sys
import os

try:
    from logic import get_chat_response
except ImportError:
    print("Error: Could not import 'logic.py'. Make sure it exists in the current directory.")
    sys.exit(1)

app = Flask(__name__, static_folder='.', static_url_path='')

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/api/chat', methods=['POST'])
def chat():
    data = request.json
    user_message = data.get('message', '')
    
    if not user_message:
        return jsonify({"error": "No message provided"}), 400

    try:
        bot_response = get_chat_response(user_message)
        return jsonify({"response": bot_response})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    print("Starting Flask server for Chatbot Design...")
    app.run(debug=True, port=5000)
