import json
import os
from student import Student

class StudentDatabase:
    """Database class for managing student records."""
    
    def __init__(self, database_file="students.json"):
        """
        Initialize the database.
        
        Args:
            database_file (str): Path to the JSON database file
        """
        self.database_file = database_file
        self.students = []
        self.load_database()
    
    def load_database(self):
        """Load students from the JSON database file."""
        if os.path.exists(self.database_file):
            try:
                with open(self.database_file, 'r', encoding='utf-8') as f:
                    data = json.load(f)
                    self.students = [
                        Student(s['name'], s['roll_number'], s['grade'])
                        for s in data
                    ]
                print(f"ბაზიდან დატვირთული {len(self.students)} სტუდენტი.")
            except Exception as e:
                print(f"ბაზის დატვირთვისას შეცდომა: {e}")
                self.students = []
        else:
            print("ბაზის ფайл ვერ მოიძებნა. დაიწყო ცარიელი ბაზა.")
            self.students = []
    
    def save_database(self):
        """Save all students to the JSON database file."""
        try:
            data = [
                {
                    'name': s.name,
                    'roll_number': s.roll_number,
                    'grade': s.grade
                }
                for s in self.students
            ]
            with open(self.database_file, 'w', encoding='utf-8') as f:
                json.dump(data, f, ensure_ascii=False, indent=2)
            print("ბაზა წარმატებით შენახულია.")
        except Exception as e:
            print(f"ბაზის შენახვის შეცდომა: {e}")
    
    def add_student(self, name, roll_number, grade):
        """
        Add a new student to the database.
        
        Args:
            name (str): Student's name
            roll_number (int): Student's ID number
            grade (char): Student's grade
        """
        if self.get_student_by_roll_number(roll_number):
            print(f"სტუდენტი როლ ნომრით {roll_number} უკვე არსებობს.")
            return False
        
        student = Student(name, roll_number, grade)
        self.students.append(student)
        self.save_database()
        print(f"სტუდენტი {name} წარმატებით დამატდა.")
        return True
    
    def remove_student(self, roll_number):
        """
        Remove a student from the database by roll number.
        
        Args:
            roll_number (int): Student's ID number
        """
        for student in self.students:
            if student.roll_number == roll_number:
                self.students.remove(student)
                self.save_database()
                print(f"სტუდენტი როლ ნომრით {roll_number} წარმატებით წაიშალა.")
                return True
        
        print(f"სტუდენტი როლ ნომრით {roll_number} ვერ მოიძებნა.")
        return False
    
    def display_all_students(self):
        """Display all students in the database."""
        if not self.students:
            print("ბაზაში სტუდენტი არ არის.")
            return
        
        print("\n" + "="*60)
        print("ყველა სტუდენტი")
        print("="*60)
        for i, student in enumerate(self.students, 1):
            print(f"{i}. {student}")
        print("="*60 + "\n")
    
    def get_student_by_roll_number(self, roll_number):
        """
        Get a student by roll number.
        
        Args:
            roll_number (int): Student's ID number
            
        Returns:
            Student: The student object if found, None otherwise
        """
        for student in self.students:
            if student.roll_number == roll_number:
                return student
        return None
    
    def get_student_by_name(self, name):
        """
        Get students by name (case-insensitive, partial match).
        
        Args:
            name (str): Student's name or partial name
            
        Returns:
            list: List of matching students
        """
        results = [
            student for student in self.students
            if name.lower() in student.name.lower()
        ]
        return results
    
    def get_students_by_grade(self, grade):
        """
        Get all students with a specific grade.
        
        Args:
            grade (char): Grade to search for
            
        Returns:
            list: List of students with the specified grade
        """
        results = [
            student for student in self.students
            if student.grade.lower() == grade.lower()
        ]
        return results
    
    def update_student(self, roll_number, name=None, grade=None):
        """
        Update a student's information.
        
        Args:
            roll_number (int): Student's ID number
            name (str): New name (optional)
            grade (char): New grade (optional)
        """
        student = self.get_student_by_roll_number(roll_number)
        if not student:
            print(f"სტუდენტი როლ ნომრით {roll_number} ვერ მოიძებნა.")
            return False
        
        if name:
            student.name = name
        if grade:
            student.grade = grade
        
        self.save_database()
        print("სტუდენტი წარმატებით განახლდა.")
        return True
