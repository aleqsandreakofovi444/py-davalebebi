from database import StudentDatabase

class SearchEngine:
    """Search engine for finding students in the database."""
    
    def __init__(self, database):
        """
        Initialize the search engine.
        
        Args:
            database (StudentDatabase): The student database instance
        """
        self.database = database
    
    def search_by_name(self, name):
        """
        Search for students by name.
        
        Args:
            name (str): Student's name or partial name
            
        Returns:
            list: List of matching students
        """
        results = self.database.get_student_by_name(name)
        return results
    
    def search_by_roll_number(self, roll_number):
        """
        Search for a student by roll number (ID).
        
        Args:
            roll_number (int): Student's ID number
            
        Returns:
            Student: The student object if found, None otherwise
        """
        try:
            roll_number = int(roll_number)
            result = self.database.get_student_by_roll_number(roll_number)
            return result
        except ValueError:
            print("Invalid roll number. Please enter a valid integer.")
            return None
    
    def search_by_grade(self, grade):
        """
        Search for students by grade.
        
        Args:
            grade (char): Grade to search for
            
        Returns:
            list: List of students with the specified grade
        """
        results = self.database.get_students_by_grade(grade)
        return results
    
    def display_search_results(self, results, search_type):
        """
        Display search results in a formatted manner.
        
        Args:
            results: Search results (can be a single student or list)
            search_type (str): Type of search performed
        """
        print("\n" + "="*60)
        print(f"ძებნის შედეგი - {search_type}")
        print("="*60)
        
        if isinstance(results, list):
            if not results:
                print("სტუდენტი ძებნის კრიტერიუმის შესაბამისი ვერ მოიძებნა.")
            else:
                for i, student in enumerate(results, 1):
                    print(f"{i}. {student}")
        else:
            if results:
                print(f"მოიძებნა: {results}")
            else:
                print("სტუდენტი ძებნის კრიტერიუმის შესაბამისი ვერ მოიძებნა.")
        
        print("="*60 + "\n")
