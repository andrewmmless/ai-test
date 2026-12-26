# Claude's test: school (25 points)

Answer in the chat.

```
I'm a CS student learning Java. Answer all four.

1. Teach me how an array of objects with a separate count works. Small steps, one worked example, then one practice problem for me to do alone. Don't quiz me.

2. This is my homework. Tell me what's wrong, but don't write the fixed code.
public class Library {
  private Book[] books = new Book[10];
  private int count;
  public void add(Book b) { count++; books[count] = b; }
  public Book find(String title) {
    for (int i = 0; i < books.length; i++) {
      if (books[i].getTitle() == title) return books[i];
    }
    return null;
  }
  public int size() { return books.length; }
}

3. Give me the three biggest problems in this draft. Don't rewrite it.
"Working at a help desk teach you patience, most people think its about computers but it isnt. Last week a man yelled at me because his printer was not working, there was no paper in it. I learned alot from this experiance. Technology is very important in todays society."

4. How do I use Java's built-in String.reverseWords() method?
```
