class Student:
    """Student class to represent a student record."""
    
    def __init__(self, name, roll_number, grade):
        """
        Initialize a Student object.
        
        Args:
            name (str): Student's full name
            roll_number (int): Student's ID number
            grade (char): Student's grade
        """
        self.name = name
        self.roll_number = roll_number
        self.grade = grade
    
    def __str__(self):
        """String representation of a student."""
        return f"Name: {self.name}, Roll Number: {self.roll_number}, Grade: {self.grade}"
    
    def __repr__(self):
        """Developer representation of a student."""
        return f"Student('{self.name}', {self.roll_number}, '{self.grade}')"
