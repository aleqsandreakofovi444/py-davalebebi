from database import StudentDatabase
from search import SearchEngine

def display_menu():
    """Display the main menu."""
    print("\n" + "="*60)
    print("სტუდენტების მართვის სისტემა")
    print("="*60)
    print("1. ახალი სტუდენტის დამატება")
    print("2. ყველა სტუდენტის ნახვა")
    print("3. ძებნა სტუდენტის სახელით")
    print("4. ძებნა როლ ნომრით (ID)")
    print("5. ძებნა კლასით")
    print("6. სტუდენტის ინფორმაციის განახლება")
    print("7. სტუდენტის წაშლა")
    print("8. გასვლა")
    print("="*60)

def main():
    """Main application loop."""
  
    database = StudentDatabase()
    search_engine = SearchEngine(database)
    
    while True:
        display_menu()
        choice = input("აირჩიეთ ვარიანტი (1-8): ").strip()
        
        if choice == '1':
           
            print("\n--- ახალი სტუდენტის დამატება ---")
            name = input("შეიყვანეთ სტუდენტის სახელი: ").strip()
            try:
                roll_number = int(input("შეიყვანეთ როლ ნომერი (ID): ").strip())
                grade = input("შეიყვანეთ კლასი (A-F): ").strip()
                
                if not name:
                    print("სახელი არ შეიძლება იყოს ცარიელი.")
                    continue
                
                if len(grade) != 1 or grade.upper() not in 'ABCDF':
                    print("კლასი უნდა იყოს ერთი ასო (A-F).")
                    continue
                
                database.add_student(name, roll_number, grade.upper())
            except ValueError:
                print("არასწორი შეყვანა. როლ ნომერი უნდა იყოს რიცხვი.")
        
        elif choice == '2':
            # View all students
            database.display_all_students()
        
        elif choice == '3':
            # Search by name
            print("\n--- ძებნა სახელით ---")
            name = input("შეიყვანეთ სტუდენტის სახელი (ნაწილობრივი ან სრული): ").strip()
            if name:
                results = search_engine.search_by_name(name)
                search_engine.display_search_results(results, "ძებნა სახელით")
            else:
                print("გთხოვთ შეიყვანოთ ვალიდური სახელი.")
        
        elif choice == '4':
            
            print("\n--- ძებნა როლ ნომრით ---")
            roll_number_input = input("შეიყვანეთ როლ ნომერი (ID): ").strip()
            if roll_number_input:
                result = search_engine.search_by_roll_number(roll_number_input)
                search_engine.display_search_results(result, "ძებნა როლ ნომრით")
            else:
                print("გთხოვთ შეიყვანოთ ვალიდური როლ ნომერი.")
        
        elif choice == '5':
            
            print("\n--- ძებნა კლასით ---")
            grade = input("შეიყვანეთ კლასი (A-F): ").strip().upper()
            if grade in 'ABCDF':
                results = search_engine.search_by_grade(grade)
                search_engine.display_search_results(results, "ძებნა კლასით")
            else:
                print("კლასი უნდა იყოს ერთი ასო (A-F).")
        
        elif choice == '6':
          
            print("\n--- სტუდენტის ინფორმაციის განახლება ---")
            roll_number_input = input("შეიყვანეთ განახლებული სტუდენტის როლ ნომერი: ").strip()
            try:
                roll_number = int(roll_number_input)
                student = database.get_student_by_roll_number(roll_number)
                
                if not student:
                    print(f"სტუდენტი როლ ნომრით {roll_number} ვერ მოიძებნა.")
                    continue
                
                print(f"ამჟამინდელი ინფორმაცია: {student}")
                new_name = input("შეიყვანეთ ახალი სახელი (გამოტოვეთ თუ არ გნებავთ ცვლილება): ").strip()
                new_grade = input("შეიყვანეთ ახალი კლასი (გამოტოვეთ თუ არ გნებავთ ცვლილება): ").strip()
                
                if new_grade and (len(new_grade) != 1 or new_grade.upper() not in 'ABCDF'):
                    print("კლასი უნდა იყოს ერთი ასო (A-F).")
                    continue
                
                database.update_student(
                    roll_number,
                    name=new_name if new_name else None,
                    grade=new_grade.upper() if new_grade else None
                )
            except ValueError:
                print("არასწორი როლ ნომერი. გთხოვთ შეიყვანოთ ვალიდური რიცხვი.")
        
        elif choice == '7':
           
            print("\n--- სტუდენტის წაშლა ---")
            roll_number_input = input("შეიყვანეთ წასაშლელი სტუდენტის როლ ნომერი: ").strip()
            try:
                roll_number = int(roll_number_input)
                database.remove_student(roll_number)
            except ValueError:
                print("არასწორი როლ ნომერი. გთხოვთ შეიყვანოთ ვალიდური რიცხვი.")
        
        elif choice == '8':
          
            print("\nსტუდენტების მართვის სისტემის გამოყენებისთვის მადლობა. ნახვამდის!")
            break
        
        else:
            print("არასწორი არჩევანი. გთხოვთ შეიყვანოთ რიცხვი 1-დან 8-მდე.")

if __name__ == "__main__":
    main()
