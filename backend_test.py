import requests
import sys
from datetime import datetime
import json

class ClinicAPITester:
    def __init__(self, base_url="https://full-stack-forms.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def run_test(self, name, method, endpoint, expected_status, data=None, expected_response_keys=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            response_data = {}
            
            try:
                response_data = response.json()
            except:
                response_data = {"raw_response": response.text}

            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                if expected_response_keys and isinstance(response_data, dict):
                    for key in expected_response_keys:
                        if key not in response_data:
                            print(f"⚠️  Warning: Expected key '{key}' not found in response")
                        else:
                            print(f"✓ Found expected key: {key}")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"Response: {response_data}")

            self.test_results.append({
                "name": name,
                "method": method,
                "endpoint": endpoint,
                "expected_status": expected_status,
                "actual_status": response.status_code,
                "success": success,
                "response": response_data
            })

            return success, response_data

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.test_results.append({
                "name": name,
                "method": method,
                "endpoint": endpoint,
                "expected_status": expected_status,
                "actual_status": "ERROR",
                "success": False,
                "error": str(e)
            })
            return False, {}

    def test_api_root(self):
        """Test API root endpoint"""
        return self.run_test(
            "API Root",
            "GET",
            "",
            200,
            expected_response_keys=["message"]
        )

    def test_create_contact_valid(self):
        """Test creating a contact with valid data"""
        test_data = {
            "name": "John Doe",
            "email": "john.doe@example.com",
            "phone": "555-123-4567",
            "message": "I would like to schedule a consultation."
        }
        
        success, response = self.run_test(
            "Create Contact - Valid Data",
            "POST",
            "contact",
            200,
            data=test_data,
            expected_response_keys=["id", "name", "email", "phone", "message", "timestamp"]
        )
        
        if success and "id" in response:
            return response["id"]
        return None

    def test_create_contact_email_only(self):
        """Test creating a contact with email only (no phone)"""
        test_data = {
            "name": "Jane Smith",
            "email": "jane.smith@example.com",
            "message": "I need a general checkup appointment."
        }
        
        return self.run_test(
            "Create Contact - Email Only",
            "POST",
            "contact",
            200,
            data=test_data,
            expected_response_keys=["id", "name", "email", "message", "timestamp"]
        )

    def test_create_contact_phone_only(self):
        """Test creating a contact with phone only (no email)"""
        test_data = {
            "name": "Bob Johnson",
            "phone": "555-987-6543",
            "message": "I have questions about your services."
        }
        
        return self.run_test(
            "Create Contact - Phone Only",
            "POST",
            "contact",
            200,
            data=test_data,
            expected_response_keys=["id", "name", "phone", "message", "timestamp"]
        )

    def test_create_contact_invalid_name(self):
        """Test creating a contact with invalid name (too short)"""
        test_data = {
            "name": "A",  # Too short
            "email": "test@example.com",
            "message": "This should fail due to short name."
        }
        
        return self.run_test(
            "Create Contact - Invalid Name",
            "POST",
            "contact",
            400,
            data=test_data
        )

    def test_create_contact_no_contact_info(self):
        """Test creating a contact without email or phone"""
        test_data = {
            "name": "Test User",
            "message": "This should fail due to missing contact info."
        }
        
        return self.run_test(
            "Create Contact - No Contact Info",
            "POST",
            "contact",
            400,
            data=test_data
        )

    def test_create_contact_invalid_email(self):
        """Test creating a contact with invalid email"""
        test_data = {
            "name": "Test User",
            "email": "invalid-email",  # Invalid email format
            "message": "This should fail due to invalid email."
        }
        
        return self.run_test(
            "Create Contact - Invalid Email",
            "POST",
            "contact",
            400,
            data=test_data
        )

    def test_create_contact_short_message(self):
        """Test creating a contact with too short message"""
        test_data = {
            "name": "Test User",
            "email": "test@example.com",
            "message": "Hi"  # Too short
        }
        
        return self.run_test(
            "Create Contact - Short Message",
            "POST",
            "contact",
            400,
            data=test_data
        )

    def test_get_contacts(self):
        """Test getting all contacts"""
        return self.run_test(
            "Get All Contacts",
            "GET",
            "contacts",
            200
        )

def main():
    print("🏥 Starting Clinic API Tests...")
    print("=" * 50)
    
    # Setup
    tester = ClinicAPITester()
    
    # Test API root
    tester.test_api_root()
    
    # Test valid contact creation scenarios
    contact_id = tester.test_create_contact_valid()
    tester.test_create_contact_email_only()
    tester.test_create_contact_phone_only()
    
    # Test validation scenarios
    tester.test_create_contact_invalid_name()
    tester.test_create_contact_no_contact_info()
    tester.test_create_contact_invalid_email()
    tester.test_create_contact_short_message()
    
    # Test getting contacts
    tester.test_get_contacts()
    
    # Print results
    print("\n" + "=" * 50)
    print(f"📊 Test Results: {tester.tests_passed}/{tester.tests_run} passed")
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 All tests passed!")
        return 0
    else:
        print("❌ Some tests failed!")
        print("\nFailed tests:")
        for result in tester.test_results:
            if not result["success"]:
                error_msg = result.get('error', f'Status {result["actual_status"]}')
                print(f"  - {result['name']}: {error_msg}")
        return 1

if __name__ == "__main__":
    sys.exit(main())