import os
import logging
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from supabase import create_client, Client

# Load environment variables
load_dotenv()

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

app = Flask(__name__)
# Enable CORS for local development
CORS(app, resources={r"/api/*": {"origins": "*"}})

SUPABASE_URL = os.environ.get("SUPABASE_URL")
SUPABASE_KEY = os.environ.get("SUPABASE_KEY")

supabase_client: Client = None

if SUPABASE_URL and SUPABASE_KEY:
    try:
        supabase_client = create_client(SUPABASE_URL, SUPABASE_KEY)
        logger.info("Supabase client initialized successfully.")
    except Exception as e:
        logger.error(f"Error initializing Supabase client: {e}")
else:
    logger.warning("SUPABASE_URL or SUPABASE_KEY not found in environment. Running in mock database mode.")

@app.route('/api/status', methods=['GET'])
def status():
    return jsonify({
        "status": "online",
        "message": "ARZIN AI Backend API is active",
        "database_connected": supabase_client is not None
    }), 200

@app.route('/api/inquiries', methods=['POST'])
def create_inquiry():
    try:
        data = request.json
        if not data:
            return jsonify({"error": "Missing request body"}), 400
        
        name = data.get("name")
        email = data.get("email")
        message = data.get("message")
        phone = data.get("phone", "")
        company = data.get("company", "")
        service = data.get("service", "")
        
        if not name or not email or not message:
            return jsonify({"error": "Name, email, and message are required fields"}), 400
        
        inquiry_payload = {
            "name": name,
            "email": email,
            "phone": phone,
            "company": company,
            "service": service,
            "message": message
        }
        
        if supabase_client:
            # Insert into Supabase
            response = supabase_client.table("inquiries").insert(inquiry_payload).execute()
            logger.info(f"Inquiry inserted to Supabase: {response.data}")
            return jsonify({
                "success": True,
                "message": "Inquiry submitted successfully to Supabase",
                "data": response.data
            }), 201
        else:
            # Fallback mock logging
            logger.info(f"[MOCK DB WORKFLOW] Inquiry received: {inquiry_payload}")
            return jsonify({
                "success": True,
                "message": "Inquiry received successfully (mock database mode)",
                "data": inquiry_payload
            }), 201
            
    except Exception as e:
        logger.error(f"Failed to submit inquiry: {e}")
        return jsonify({"error": f"Internal Server Error: {str(e)}"}), 500

if __name__ == '__main__':
    # Run server locally on port 5000
    port = int(os.environ.get("PORT", 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
