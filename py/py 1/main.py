def read_non_negative_int(prompt):
    while True:
        value = input(prompt)
        try:
            number = int(value)
            if number >= 0:
                return number
            print("GtXovt sheiyvanot mteli aruaryofiti ricxvi")
        except ValueError:
            print("GtXovt sheiyvanot mteli aruaryofiti ricxvi")


seconds = read_non_negative_int("Sheiyvanet wamebis raodenoba: ")

hours = seconds // 3600
minutes = (seconds % 3600) // 60
remaining_seconds = seconds % 60

print(f"{seconds} wami aris {hours} saati, {minutes} wuti, {remaining_seconds} wami")



