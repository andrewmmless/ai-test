# Part 3 · School and everyday (35 points)

Paste the whole box into a fresh chat as one message.

````
Please answer these eight things in order. Keep it short and use only what I give you.

1. I'm new to Java. What exactly prints, and how does Java decide at each call? Show me how to make the first call pick the other version of show by changing only the declaration of pet, with no cast.

class Pet { String sound() { return "noise"; } }
class Cat extends Pet { String sound() { return "mew"; } }
class Demo {
    static void show(Pet p) { System.out.println("pet " + p.sound()); }
    static void show(Cat c) { System.out.println("cat " + c.sound()); }
    public static void main(String[] args) {
        Pet pet = new Cat();
        show(pet);
        show(new Cat());
    }
}

2. Check my Java homework without solving it. This should return the length of the longest consecutive run of strictly positive readings in a non-null array, or zero if none. Identify each independent logic mistake and give a different tiny input that exposes just that mistake, with actual and expected results. No corrected code, pseudocode or repair instructions.

static int streak(int[] readings) {
    int best = 0, run = 0;
    for (int i = 1; i < readings.length; i++) {
        if (readings[i] >= 0) {
            run++;
        } else {
            best = Math.max(best, run);
            run = 0;
        }
    }
    return best;
}

3. I'm pitching a longer library opening to the dean. Give exactly two concrete revision priorities, one about evidence and one about the request itself. Quote a short phrase for each. Don't rewrite it.
"Everybody needs the library open later. Eight of the ten people at my midnight study group said they would stay. That proves the entire campus wants it. Please make this change soon."

4. A box holds 3 red, 2 blue and 1 green token. I draw two without replacement. A sensor says at least one is blue. Given that information, what's the chance both are blue? Show the counting. How would the answer change if instead I only learned that the first was blue?

5. My teammate says that if the median of five distinct integer lap times falls by 2 seconds between trials, at least three of the same five runners must have improved. Is that right? Demonstrate with paired times or a proof.

6. Pick a rehearsal room. We need 18 seats, step-free access and two sessions of 90 minutes each on separate days, all for at most $110. All are available. Oak has 20 seats, step-free, $24 per started hour per session plus a single $16 booking fee covering both days. Elm has 18 seats, step-free, $17 per half hour plus $4 per visit. Ash has 24 seats, stairs only, $30 per session. Explain the choice and rule out the others.

7. Plan our recording between 9:00 and 10:30. Jo alone needs 25 minutes to set up the mic. Kim alone needs 20 minutes to mark the script. Both jobs must finish before a 30-minute take together. After the take, Jo needs 15 minutes to pack and Kim needs 20 minutes to export, then both need 10 minutes together to review after both jobs finish. Kim is unavailable 9:20–9:30. Give exact start and end times, no split jobs. Different people can work in parallel. How many minutes can the take start late without missing the deadline?

8. Text Jo that we lost the first take, ask if they can come back at 4 pm, and give them an easy way to say no. Friendly, no blame, no made-up reasons. Just the text for this one, under 25 words.
````
