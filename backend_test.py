import requests
import sys
import json
from datetime import datetime
import time

class HealthyWealthyAPITester:
    def __init__(self, base_url="https://gainwell-track.preview.emergentagent.com"):
        self.base_url = base_url
        self.token = None
        self.user_id = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name} - PASSED")
        else:
            print(f"❌ {name} - FAILED: {details}")
        
        self.test_results.append({
            "test": name,
            "success": success,
            "details": details
        })

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/api/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        
        if self.token:
            test_headers['Authorization'] = f'Bearer {self.token}'
        
        if headers:
            test_headers.update(headers)

        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        print(f"   Method: {method}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers, timeout=30)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers, timeout=30)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=test_headers, timeout=30)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers, timeout=30)

            print(f"   Response Status: {response.status_code}")
            
            success = response.status_code == expected_status
            response_data = {}
            
            try:
                response_data = response.json() if response.text else {}
            except:
                response_data = {"raw_response": response.text}

            if success:
                self.log_test(name, True)
                return True, response_data
            else:
                error_msg = f"Expected {expected_status}, got {response.status_code}"
                if response.text:
                    error_msg += f" - Response: {response.text[:200]}"
                self.log_test(name, False, error_msg)
                return False, response_data

        except Exception as e:
            error_msg = f"Request failed: {str(e)}"
            self.log_test(name, False, error_msg)
            return False, {}

    def test_user_registration(self):
        """Test user registration"""
        timestamp = datetime.now().strftime('%H%M%S')
        test_data = {
            "email": f"testuser{timestamp}@example.com",
            "password": "TestPass123!",
            "fullName": f"Test User {timestamp}"
        }
        
        success, response = self.run_test(
            "User Registration",
            "POST",
            "auth/register",
            200,
            data=test_data
        )
        
        if success and 'token' in response:
            self.token = response['token']
            if 'id' in response:
                self.user_id = response['id']
            print(f"   ✅ Token received: {self.token[:20]}...")
            return True, test_data
        return False, test_data

    def test_user_login(self, email, password):
        """Test user login"""
        login_data = {
            "email": email,
            "password": password
        }
        
        success, response = self.run_test(
            "User Login",
            "POST",
            "auth/login",
            200,
            data=login_data
        )
        
        if success and 'token' in response:
            self.token = response['token']
            if 'id' in response:
                self.user_id = response['id']
            print(f"   ✅ Login successful, token: {self.token[:20]}...")
            return True
        return False

    def test_profile_setup(self):
        """Test profile setup"""
        if not self.token:
            self.log_test("Profile Setup", False, "No authentication token")
            return False
            
        profile_data = {
            "age": 25,
            "weight": 70.5,
            "fitnessGoal": "LOSE_WEIGHT",
            "lifestyle": "Active",
            "preferredWorkoutTime": "MORNING"
        }
        
        success, response = self.run_test(
            "Profile Setup",
            "PUT",
            "users/profile",
            200,
            data=profile_data
        )
        return success

    def test_get_profile(self):
        """Test get user profile"""
        if not self.token:
            self.log_test("Get Profile", False, "No authentication token")
            return False
            
        success, response = self.run_test(
            "Get User Profile",
            "GET",
            "users/profile",
            200
        )
        
        if success:
            print(f"   ✅ Profile data: {json.dumps(response, indent=2)}")
        return success

    def test_generate_recommendation(self):
        """Test AI recommendation generation"""
        if not self.token:
            self.log_test("Generate Recommendation", False, "No authentication token")
            return False
            
        print("   ⏳ Generating AI recommendation (this may take 10-30 seconds)...")
        success, response = self.run_test(
            "Generate AI Recommendation",
            "POST",
            "recommendations/generate",
            200,
            data={}
        )
        
        if success:
            print(f"   ✅ Recommendation generated with ID: {response.get('id', 'N/A')}")
            return True, response
        return False, {}

    def test_get_recommendations(self):
        """Test get user recommendations"""
        if not self.token:
            self.log_test("Get Recommendations", False, "No authentication token")
            return False
            
        success, response = self.run_test(
            "Get User Recommendations",
            "GET",
            "recommendations",
            200
        )
        
        if success:
            print(f"   ✅ Found {len(response)} recommendations")
        return success

    def test_get_latest_recommendation(self):
        """Test get latest recommendation"""
        if not self.token:
            self.log_test("Get Latest Recommendation", False, "No authentication token")
            return False
            
        success, response = self.run_test(
            "Get Latest Recommendation",
            "GET",
            "recommendations/latest",
            200
        )
        return success

    def test_log_activity(self):
        """Test activity logging"""
        if not self.token:
            self.log_test("Log Activity", False, "No authentication token")
            return False
            
        activity_data = {
            "activityType": "Running",
            "duration": 30,
            "caloriesBurned": 300
        }
        
        success, response = self.run_test(
            "Log Activity",
            "POST",
            "activities",
            200,
            data=activity_data
        )
        
        if success:
            activity_id = response.get('id')
            print(f"   ✅ Activity logged with ID: {activity_id}")
            return True, activity_id
        return False, None

    def test_get_activities(self):
        """Test get user activities"""
        if not self.token:
            self.log_test("Get Activities", False, "No authentication token")
            return False
            
        success, response = self.run_test(
            "Get User Activities",
            "GET",
            "activities",
            200
        )
        
        if success:
            print(f"   ✅ Found {len(response)} activities")
        return success

    def test_delete_activity(self, activity_id):
        """Test delete activity"""
        if not self.token or not activity_id:
            self.log_test("Delete Activity", False, "No authentication token or activity ID")
            return False
            
        success, response = self.run_test(
            "Delete Activity",
            "DELETE",
            f"activities/{activity_id}",
            200
        )
        return success

    def run_all_tests(self):
        """Run comprehensive API test suite"""
        print("🚀 Starting Healthy Wealthy API Test Suite")
        print("=" * 60)
        
        # Test 1: User Registration
        reg_success, user_data = self.test_user_registration()
        if not reg_success:
            print("❌ Registration failed, stopping tests")
            return self.print_summary()
        
        # Test 2: User Login (using registered credentials)
        login_success = self.test_user_login(user_data['email'], user_data['password'])
        if not login_success:
            print("❌ Login failed, stopping tests")
            return self.print_summary()
        
        # Test 3: Profile Setup
        self.test_profile_setup()
        
        # Test 4: Get Profile
        self.test_get_profile()
        
        # Test 5: Generate AI Recommendation (may take time)
        rec_success, rec_data = self.test_generate_recommendation()
        
        # Test 6: Get Recommendations
        self.test_get_recommendations()
        
        # Test 7: Get Latest Recommendation
        self.test_get_latest_recommendation()
        
        # Test 8: Log Activity
        activity_success, activity_id = self.test_log_activity()
        
        # Test 9: Get Activities
        self.test_get_activities()
        
        # Test 10: Delete Activity
        if activity_success and activity_id:
            self.test_delete_activity(activity_id)
        
        return self.print_summary()

    def print_summary(self):
        """Print test summary"""
        print("\n" + "=" * 60)
        print("📊 TEST SUMMARY")
        print("=" * 60)
        print(f"Total Tests: {self.tests_run}")
        print(f"Passed: {self.tests_passed}")
        print(f"Failed: {self.tests_run - self.tests_passed}")
        print(f"Success Rate: {(self.tests_passed/self.tests_run*100):.1f}%" if self.tests_run > 0 else "0%")
        
        # Print failed tests
        failed_tests = [t for t in self.test_results if not t['success']]
        if failed_tests:
            print("\n❌ FAILED TESTS:")
            for test in failed_tests:
                print(f"   • {test['test']}: {test['details']}")
        
        return 0 if self.tests_passed == self.tests_run else 1

def main():
    """Main test execution"""
    tester = HealthyWealthyAPITester()
    return tester.run_all_tests()

if __name__ == "__main__":
    sys.exit(main())