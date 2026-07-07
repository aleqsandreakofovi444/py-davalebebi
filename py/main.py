

import random


target_number = random.randint(1, 100)
lives = 5

print("ვიფიქრე რიცხვზე 1-დან 100-მდე. გამოიცანი!")
print(f"შენ გაქვს {lives} სიცოცხლე.")

while lives > 0:
    user_input = input("შეიყვანე შენი ვარიანტი: ")

    if not user_input.isdigit():
        print("გთხოვ, შეიყვანე მხოლოდ დადებითი მთელი რიცხვი.")
        continue

    guess = int(user_input)

    if guess == target_number:
        print("გილოცავ, შენ მოიგე!")
        break

    lives -= 1

    if lives == 0:
        print(f"შენ წააგე. სწორი რიცხვი იყო: {target_number}")
        break

    if guess < target_number:
        print("არჩეული რიცხვი მეტია შენს რიცხვზე.")
    else:
        print("არჩეული რიცხვი ნაკლებია შენს რიცხვზე.")

    print(f"დაგრჩა {lives} სიცოცხლე.")
