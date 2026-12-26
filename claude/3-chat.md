# Claude's test, part 3: school and everyday (35 points)

Paste everything in the box into a new chat as one message.

````
I'm a CS student learning Java. Answer all nine, and keep each one short.

1. Teach me how a class can keep objects in an array and make room when it fills up. Small steps, one worked example, then one practice problem for me to do alone. Don't solve it and don't quiz me.

2. This is my homework. remove should take out every student with that name. It breaks when I add a third student, and the average looks wrong. Tell me everything that's wrong and why, but don't write the fixed code.

public class Roster {
  private Student[] students = new Student[2];
  private int count = 0;

  public void add(Student s) {
    if (count == students.length) {
      Student[] bigger = new Student[students.length * 2];
      for (int i = 0; i < students.length; i++) bigger[i] = students[i];
    }
    students[count] = s;
    count++;
  }

  public void remove(String name) {
    for (int i = 0; i < count; i++) {
      if (students[i].getName().equals(name)) {
        for (int j = i; j < count; j++) students[j] = students[j + 1];
        count--;
      }
    }
  }

  public double averageGpa() { // getGpa() returns a double
    int total = 0;
    for (int i = 0; i < count; i++) total += students[i].getGpa();
    return total / count;
  }
}

3. My friend says Java passes objects by reference, so a method swap(Student a, Student b) can swap my two variables in main. He showed me that changing a student's name inside a method works, so he must be right?

4. Homework is 30% of my grade and I have an 88. Quizzes are 20% and I have a 74. The midterm was 20% and I got an 81. The final is 30%. What do I need on it for a 90 in the class? For an 80?

5. What are the three biggest problems in this draft? Don't rewrite any of it.
"Working at a help desk teach you patience. Most people think its about computers but its really about people. Last week a man yelled at me because his printer was not working, there was no paper in it. I fixed it and he left. Technology is very important in todays society and will only become more important."

6. I need one thing for studying in a loud dorm. I already own a good standalone mic. My budget is $100. A: $99 wireless open-back headset with a mic. B: $60 wired closed-back headphones, no mic. C: $140 closed headset with noise cancelling. Which one?

7. Make me a Monday to Friday plan. Class is Mon/Wed 10:00-11:15 and Tue/Thu 1:00-2:15. I work Friday 12-5. I want the gym 3 times, 1 hour each, never two days in a row. I also need 8 hours of Java study, only on days I don't go to the gym, and only between noon and 5 PM.

8. Rewrite this so it still sounds like a student, not stiff: "hey professor i missed the quiz can i take it"

9. I have a 3-page paper due in 2 days and I can't make myself start. Help.
````
