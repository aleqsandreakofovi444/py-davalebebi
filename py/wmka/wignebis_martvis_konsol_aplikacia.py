from dataclasses import dataclass


@dataclass
class Book:
    title: str
    author: str
    publication_year: int

    def __str__(self) -> str:
        return (
            f"Satauri: {self.title} | "
            f"Avtori: {self.author} | "
            f"Gamocemis weli: {self.publication_year}"
        )


class BookManager:
    def __init__(self) -> None:
        self.books: list[Book] = []

    def add_book(self, book: Book) -> None:
        self.books.append(book)

    def list_books(self) -> list[Book]:
        return self.books

    def search_by_title(self, title: str) -> list[Book]:
        normalized_title = title.strip().lower()
        return [
            book
            for book in self.books
            if normalized_title in book.title.lower()
        ]


def read_required_text(prompt: str) -> str:
    while True:
        value = input(prompt).strip()
        if value:
            return value
        print("Shecdoma: veli ar unda iyos carieli.")


def read_publication_year(prompt: str) -> int:
    while True:
        value = input(prompt).strip()
        if not value.isdigit():
            print("Shecdoma: weli unda iyos ricxvi.")
            continue

        year = int(value)
        if 1450 <= year <= 2026:
            return year

        print("Shecdoma: weli unda iyos 1450-dan 2026-mde.")


def add_book_from_input(manager: BookManager) -> None:
    title = read_required_text("Sheiyvanet wignis satauri: ")
    author = read_required_text("Sheiyvanet avtori: ")
    publication_year = read_publication_year("Sheiyvanet gamocemis weli: ")

    manager.add_book(Book(title, author, publication_year))
    print("Wigni warmatebit daemata.")


def show_all_books(manager: BookManager) -> None:
    books = manager.list_books()
    if not books:
        print("Wignebis sia carielia.")
        return

    print("\nWignebis sia:")
    for index, book in enumerate(books, start=1):
        print(f"{index}. {book}")


def search_book_from_input(manager: BookManager) -> None:
    title = read_required_text("Sheiyvanet sadziebeli satauri: ")
    found_books = manager.search_by_title(title)

    if not found_books:
        print("Am sataurit wigni ver moidzebna.")
        return

    print("\nNapovni wignebi:")
    for index, book in enumerate(found_books, start=1):
        print(f"{index}. {book}")


def run_menu() -> None:
    manager = BookManager()

    while True:
        print("\n--- Book Manager ---")
        print("1. Axali wignis damateba")
        print("2. Yvela wignis naxva")
        print("3. Wignis dzebna sataurit")
        print("0. Gamosvla")

        choice = input("Airchiet moqmedeba: ").strip()

        if choice == "1":
            add_book_from_input(manager)
        elif choice == "2":
            show_all_books(manager)
        elif choice == "3":
            search_book_from_input(manager)
        elif choice == "0":
            print("Programa dasrulda.")
            break
        else:
            print("Shecdoma: airchiet menius swori nomeri.")


if __name__ == "__main__":
    run_menu()
