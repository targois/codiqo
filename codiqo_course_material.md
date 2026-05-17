**CODIQO**

**Python Microlearning Course**

Complete Lesson Material & Assessment Guide

| 35 Lessons | 3 Levels | 5 Modules |
| :---: | :---: | :---: |

*Gamified Python Education Platform — MVP Curriculum*

**🟢  Beginner Level**

# **Module 1 — First Steps in Python**

| BEGINNER | *Module 1 — First Steps in Python* |
| :---: | :---- |

## **print() and First Output**

| 🎯  Learning Goal Understand how Python displays information on the screen using the print() function. |
| :---- |

**📖  Theory**

Every program needs a way to communicate results. In Python, the simplest form of communication is output — text or values shown to the user. The print() function is Python's built-in way of displaying information.

When Python encounters print(), it evaluates whatever is inside the parentheses and sends it to the standard output — typically your terminal or the platform's output panel.

You can print plain text (called a string), numbers, or even the result of a calculation. print() always adds a newline at the end, so each call starts on a new line.

| 💡  Real-World Analogy *Think of print() as a megaphone. Your program runs silently inside the computer, and print() is how it shouts its results out to the world. Without it, the program would finish its work without you ever seeing the result.* |
| :---- |

**💻  Code Example**

| print('Hello, world\!') |
| :---- |
| print(42) |
| print(3 \+ 5\) |
| print('Welcome to Codiqo\!') |

**🔍  Code Explanation**

▸  Line 1: Prints the string 'Hello, world\!' — the classic first program.

▸  Line 2: Prints the integer 42 directly.

▸  Line 3: Evaluates the expression 3 \+ 5 first, then prints 8\.

▸  Line 4: Prints a motivational message — useful for user-facing programs.

| ⚠️  Common Mistake Forgetting the parentheses. Writing print 'Hello' works in very old Python 2 but causes a SyntaxError in Python 3\. Always use print('Hello') with parentheses. |
| :---- |

**⭐  Lesson Reward: \+10 XP**

| 📝  Assessment — Output Prediction |
| :---- |
| **Question:** What will the following code print?print(10 \+ 5)print('Codiqo') A.  10 \+ 5 and Codiqo B.  15 and Codiqo C.  15Codiqo on one line D.  An error **✅  Correct Answer: B — 15 and Codiqo on separate lines** 💡  Python evaluates 10 \+ 5 to 15 first, then prints it. The second print call outputs 'Codiqo' on a new line because print() always adds a newline. |

| BEGINNER | *Module 1 — First Steps in Python* |
| :---: | :---- |

## **Variables**

| 🎯  Learning Goal Understand variables as named containers for storing values, and learn how to assign and use them. |
| :---- |

**📖  Theory**

A variable is a named location in memory where a program stores a value. Instead of using a raw number or text every time you need it, you give the value a name — and use that name throughout your code.

In Python, you create a variable by writing its name, then an equals sign (=), then the value. This is called assignment. The variable now holds that value until it is reassigned.

Variable names should be meaningful. Using score instead of x tells the reader (and your future self) exactly what the value represents. Python variable names are case-sensitive: Score and score are two different variables.

| 💡  Real-World Analogy *Imagine a label maker. You write a name on a label, stick it on a box, and put something inside. Later, when you need the contents, you just find the box by its label. Variables are labels for boxes of data in your program's memory.* |
| :---- |

**💻  Code Example**

| username \= 'alex' |
| :---- |
| score \= 120 |
| level \= 3 |
|   |
| print(username) |
| print('Level:', level) |
| print('Score:', score) |

**🔍  Code Explanation**

▸  Lines 1-3: Three variables are created and assigned values.

▸  Line 5: Prints the contents of 'username' — outputs alex.

▸  Line 6: Prints a label and the value of 'level' — outputs Level: 3\.

▸  Line 7: Outputs Score: 120\.

| ⚠️  Common Mistake Confusing \= (assignment) with \== (comparison). Writing score \== 120 does not store 120 in score — it checks whether score already equals 120\. Always use a single \= to assign a value. |
| :---- |

**⭐  Lesson Reward: \+10 XP**

| 📝  Assessment — Fill in the Missing Code |
| :---- |
| **Question:** Complete the code so it stores the player's name 'Maya' in a variable and prints it.\_\_\_\_\_ \= 'Maya'print(\_\_\_\_\_) **✅  Correct Answer: name \= 'Maya' / print(name)** 💡  The variable name 'name' is assigned the string 'Maya'. The same name is then used inside print() to display its value. |

| BEGINNER | *Module 1 — First Steps in Python* |
| :---: | :---- |

## **Data Types**

| 🎯  Learning Goal Learn the difference between Python's core data types: strings, integers, floats, and Booleans. |
| :---- |

**📖  Theory**

Every value in Python has a type. The type determines what you can do with the value and how Python stores it in memory.

The four most important basic types are: str (text, written in quotes), int (whole numbers), float (decimal numbers), and bool (True or False).

Even though 10 and '10' look similar, Python treats them very differently. The integer 10 can be used in arithmetic; the string '10' cannot — it is just text that happens to contain digits.

| 💡  Real-World Analogy *Think of data types like containers in a kitchen. A bowl is for solids, a jug is for liquids. You cannot pour water into a bowl designed for flour without making a mess. Python's types work the same way — each kind of data has its own rules.* |
| :---- |

**💻  Code Example**

| name \= 'Codiqo'        \# str |
| :---- |
| lessons\_done \= 5       \# int |
| completion \= 0.75      \# float |
| is\_premium \= True      \# bool |
|   |
| print(type(name)) |
| print(type(lessons\_done)) |
| print(type(completion)) |
| print(type(is\_premium)) |

**🔍  Code Explanation**

▸  Each variable is assigned a value of a different type.

▸  type() is a built-in function that tells you what type a value belongs to.

▸  Outputs will be: \<class 'str'\>, \<class 'int'\>, \<class 'float'\>, \<class 'bool'\>.

| ⚠️  Common Mistake Mixing types in operations. Writing '5' \+ 3 causes a TypeError because Python cannot add a string and an integer. Use int('5') \+ 3 to convert first. |
| :---- |

**⭐  Lesson Reward: \+10 XP**

| 📝  Assessment — Multiple Choice |
| :---- |
| **Question:** Which of the following is a float value? A.  True B.  '3.14' C.  3.14 D.  314 **✅  Correct Answer: C — 3.14** 💡  3.14 is a float because it contains a decimal point. '3.14' is a string (it is in quotes), 314 is an int, and True is a bool. |

| BEGINNER | *Module 1 — First Steps in Python* |
| :---: | :---- |

## **Comments in Code**

| 🎯  Learning Goal Learn how to write comments that explain your code without affecting how it runs. |
| :---- |

**📖  Theory**

A comment is a line in your code that Python completely ignores when running the program. Comments exist only for humans — to explain what the code does, why a decision was made, or to leave a reminder.

In Python, a comment starts with the \# symbol. Everything after \# on that line is treated as a comment.

Comments are especially important in team projects, when revisiting old code, and when learning — they force you to articulate your understanding in plain language.

| 💡  Real-World Analogy *Think of comments as sticky notes on a recipe. The cooking instructions (the code) stay the same, but the sticky notes help the chef (the developer) remember why a step is done in a particular way.* |
| :---- |

**💻  Code Example**

| \# This program greets the user |
| :---- |
| username \= 'Alex'     \# store the player name |
|   |
| \# Display the greeting |
| print('Hello,', username) |

**🔍  Code Explanation**

▸  Line 1: A standalone comment describing the program's purpose.

▸  Line 2: An inline comment after the code on the same line.

▸  Line 4: A comment above the print call explaining what follows.

▸  Line 5: The actual code — the comments have no effect on output.

| ⚠️  Common Mistake Using comments to hide broken or unnecessary code for long periods. Commented-out code clutters files and confuses other developers. Use comments to explain, not to archive. |
| :---- |

**⭐  Lesson Reward: \+10 XP**

| 📝  Assessment — Select the Correct Line |
| :---- |
| **Question:** Which line correctly adds a comment in Python? A.  // This is a comment B.  /\* This is a comment \*/ C.  \# This is a comment D.  \-- This is a comment **✅  Correct Answer: C — \# This is a comment** 💡  Python uses \# for single-line comments. The // and /\* \*/ styles are used in JavaScript and C-family languages. \-- is used in SQL. Only \# works in Python. |

| BEGINNER | *Module 1 — First Steps in Python* |
| :---: | :---- |

## **Mathematical Operations**

| 🎯  Learning Goal Practice Python's arithmetic operators and understand how each one behaves. |
| :---- |

**📖  Theory**

Python supports all standard arithmetic operations: addition (+), subtraction (-), multiplication (\*), and division (/). It also has two operators that beginners often overlook: integer division (//) and remainder (%).

Regular division (/) always returns a float, even when dividing two integers that divide evenly. Integer division (//) discards the decimal part and returns only the whole number.

The modulo operator (%) returns the remainder after division. It is extremely useful for checking whether a number is even or odd, or for cycling through values.

| 💡  Real-World Analogy *Integer division is like splitting a pizza. If you have 7 slices among 2 people, each gets 3 slices (7 // 2 \= 3), and there is 1 leftover (7 % 2 \= 1).* |
| :---- |

**💻  Code Example**

| print(10 \+ 3\)    \# 13 |
| :---- |
| print(10 \- 3\)    \# 7 |
| print(10 \* 3\)    \# 30 |
| print(10 / 3\)    \# 3.3333... |
| print(10 // 3\)   \# 3 |
| print(10 % 3\)    \# 1 |
| print(2 \*\* 8\)    \# 256  (exponentiation) |

**🔍  Code Explanation**

▸  Each line shows one arithmetic operation and its expected result as a comment.

▸  Note that 10 / 3 returns a float (3.333...), while 10 // 3 returns an int (3).

▸  \*\* is Python's exponentiation operator — 2 \*\* 8 means 2 to the power of 8\.

| ⚠️  Common Mistake Expecting / to behave like //. In Python 3, 10 / 2 returns 5.0 (a float), not 5 (an int). If you need a whole number result, use 10 // 2\. |
| :---- |

**⭐  Lesson Reward: \+10 XP**

| 📝  Assessment — Output Prediction |
| :---- |
| **Question:** What does this code print?print(17 % 5\) A.  3 B.  2 C.  3.4 D.  0 **✅  Correct Answer: B — 2** 💡  17 divided by 5 equals 3 with a remainder of 2\. The modulo operator (%) returns only the remainder, so the result is 2\. |

| BEGINNER | *Module 1 — First Steps in Python* |
| :---: | :---- |

## **Working with Text**

| 🎯  Learning Goal Learn how to work with strings, combine them, and format dynamic text using f-strings. |
| :---- |

**📖  Theory**

A string in Python is a sequence of characters wrapped in single or double quotes. Strings are used everywhere in applications — for names, messages, labels, and user-facing content.

Concatenation joins two strings together using the \+ operator. However, mixing a string and a non-string with \+ causes an error. The safer and more readable approach for dynamic text is the f-string.

An f-string (formatted string literal) starts with the letter f before the opening quote. Inside the string, you can embed any Python expression inside curly braces {} and Python will evaluate and insert it automatically.

| 💡  Real-World Analogy *An f-string is like a form letter with blank fields. You write the template — 'Dear \_\_\_\_\_, you earned \_\_\_\_\_ XP' — and Python fills in the values from your variables automatically.* |
| :---- |

**💻  Code Example**

| first \= 'Code' |
| :---- |
| second \= 'iqo' |
| combined \= first \+ second |
| print(combined)              \# Codiqo |
|   |
| username \= 'Maya' |
| xp \= 250 |
| message \= f'Hello, {username}\! You have {xp} XP.' |
| print(message) |

**🔍  Code Explanation**

▸  Lines 1-4: String concatenation joins two strings with \+.

▸  Lines 6-9: An f-string embeds the values of 'username' and 'xp' directly into the string.

▸  Output: Hello, Maya\! You have 250 XP.

| ⚠️  Common Mistake Using \+ to join a string and a number. Writing 'Score: ' \+ 100 causes a TypeError. Use an f-string instead: f'Score: {100}' or convert explicitly: 'Score: ' \+ str(100). |
| :---- |

**⭐  Lesson Reward: \+10 XP**

| 📝  Assessment — Fill in the Missing Code |
| :---- |
| **Question:** Complete the f-string to display: 'Level 5 unlocked\!'level \= 5print(f'Level \_\_\_\_\_ unlocked\!') **✅  Correct Answer: {level}** 💡  Inside an f-string, variable names are placed inside curly braces {}. Python replaces {level} with the value 5 at runtime. |

| BEGINNER | *Module 1 — First Steps in Python* |
| :---: | :---- |

## **User Input with input()**

| 🎯  Learning Goal Understand how programs receive data from the user and how to handle the text that input() returns. |
| :---- |

**📖  Theory**

Programs become interactive when they can receive information from the user. Python's input() function pauses the program, displays an optional prompt message, and waits for the user to type something and press Enter.

input() always returns the user's response as a string, regardless of what was typed. If you ask for a number and the user types 25, you receive the string '25', not the integer 25\.

To use the input as a number, you must convert it using int() or float(). This is called type conversion, or casting.

| 💡  Real-World Analogy *input() is like a receptionist asking a visitor to fill in a form. The visitor always writes in text, even if the answer is a number. Before the information can be used in calculations, someone must convert the written text into usable data.* |
| :---- |

**💻  Code Example**

| name \= input('What is your name? ') |
| :---- |
| print(f'Welcome, {name}\!') |
|   |
| age\_text \= input('Enter your age: ') |
| age \= int(age\_text) |
| print(f'You will be {age \+ 1} next year.') |

**🔍  Code Explanation**

▸  Line 1: Displays the prompt and stores the response as a string in 'name'.

▸  Line 2: Greets the user using their name.

▸  Line 4: Stores the raw string input in 'age\_text'.

▸  Line 5: Converts the string to an integer with int().

▸  Line 6: Uses age in arithmetic — only possible after conversion.

| ⚠️  Common Mistake Forgetting to convert input before arithmetic. If you write age \= input('Age: ') and then try age \+ 1, Python raises a TypeError because you cannot add a string and an integer. |
| :---- |

**⭐  Lesson Reward: \+10 XP**

| 📝  Assessment — Code Completion |
| :---- |
| **Question:** The user types '30'. Complete the code to print their age plus 10.age \= input('Enter age: ')print(\_\_\_\_\_ \+ 10\) **✅  Correct Answer: int(age)** 💡  input() returns a string. To add 10 to it, you must first convert it to an integer using int(age). Then int(age) \+ 10 evaluates to 40\. |

# **Module 2 — Program Logic**

| BEGINNER | *Module 2 — Program Logic* |
| :---: | :---- |

## **if / else Conditions**

| 🎯  Learning Goal Understand how Python checks a condition and chooses between two possible actions. |
| :---- |

**📖  Theory**

An if statement lets your program make a decision. If the condition is True, one block of code runs. If the condition is False, that block is skipped.

An else clause adds a second path. When the if condition is False, the else block runs instead. Every situation is handled — either one path or the other.

Indentation is not optional in Python — it defines which code belongs inside the if or else block. Code indented under if only runs when the condition is True.

| 💡  Real-World Analogy *An if/else is like a gate with a keycard. If your card is valid, the gate opens and you walk through. If it is not, the gate stays closed and you are redirected. The gate always makes a decision — it never ignores you.* |
| :---- |

**💻  Code Example**

| score \= 85 |
| :---- |
|   |
| if score \>= 60: |
|     print('Lesson passed\! \+50 XP') |
| else: |
|     print('Try again. Keep going\!') |

**🔍  Code Explanation**

▸  Line 1: score holds the value 85\.

▸  Line 3: Python checks whether 85 \>= 60\. This is True.

▸  Line 4: Since the condition is True, this line runs.

▸  Lines 5-6: The else block is skipped because the condition was True.

| ⚠️  Common Mistake Forgetting the colon (:) after if or else. Python requires a colon at the end of every conditional header. Omitting it causes a SyntaxError. |
| :---- |

**⭐  Lesson Reward: \+15 XP**

| 📝  Assessment — Arrange Code Lines |
| :---- |
| **Question:** Arrange these lines to create valid if/else code that prints 'Access granted' if level is 5 or higher, otherwise 'Access denied'. A.  if level \>= 5: B.      print('Access denied') C.      print('Access granted') D.  else: **✅  Correct Answer: Line 1: if level \>= 5: → Line 3: print('Access granted') → Line 4: else: → Line 2: print('Access denied')** 💡  The if header comes first with its colon, followed by the indented True branch. else: with its colon follows, then the indented False branch. |

| BEGINNER | *Module 2 — Program Logic* |
| :---: | :---- |

## **elif and Multiple Decisions**

| 🎯  Learning Goal Learn how to handle more than two possible outcomes using elif. |
| :---- |

**📖  Theory**

When a program needs to choose between three or more outcomes, if/else alone is not enough. Python's elif (short for 'else if') adds additional conditions to check in sequence.

Python evaluates conditions from top to bottom and stops at the first one that is True. Once a match is found, its block runs and the rest of the chain is skipped.

An elif chain should end with a plain else to catch any case that none of the specific conditions covered.

| 💡  Real-World Analogy *elif is like a tiered reward system. If a player earns 100+ XP, they get gold. Else if they earn 50+, they get silver. Else if they earn 25+, they get bronze. Otherwise, they receive encouragement. The game checks each tier in order and stops at the first match.* |
| :---- |

**💻  Code Example**

| xp \= 70 |
| :---- |
|   |
| if xp \>= 100: |
|     print('Gold rank') |
| elif xp \>= 50: |
|     print('Silver rank') |
| elif xp \>= 25: |
|     print('Bronze rank') |
| else: |
|     print('Keep earning XP\!') |

**🔍  Code Explanation**

▸  xp is 70\. Python checks 70 \>= 100 — False. Moves to next.

▸  Checks 70 \>= 50 — True. Prints 'Silver rank' and exits the chain.

▸  The remaining elif and else blocks are never evaluated.

| ⚠️  Common Mistake Placing more specific conditions after more general ones. If you write if xp \>= 25 before elif xp \>= 100, a player with 150 XP will match the first condition and never reach the gold tier. |
| :---- |

**⭐  Lesson Reward: \+15 XP**

| 📝  Assessment — Output Prediction |
| :---- |
| **Question:** What will this code print if score \= 45?if score \>= 80:    print('A')elif score \>= 60:    print('B')elif score \>= 40:    print('C')else:    print('F') A.  A B.  B C.  C D.  F **✅  Correct Answer: C — the letter C** 💡  45 does not meet \>= 80 or \>= 60\. It does meet \>= 40, so Python prints 'C' and exits the chain. |

| BEGINNER | *Module 2 — Program Logic* |
| :---: | :---- |

## **Comparison Operators**

| 🎯  Learning Goal Practice Python's six comparison operators and understand how they produce Boolean results. |
| :---- |

**📖  Theory**

Comparison operators compare two values and always return True or False. Python has six: \== (equal), \!= (not equal), \> (greater than), \< (less than), \>= (greater than or equal), and \<= (less than or equal).

The result of a comparison is a Boolean value. This result is what if statements evaluate.

The most important distinction for beginners is between \= (assignment) and \== (comparison). Writing if score \= 100 is a common mistake that causes a SyntaxError in Python.

| 💡  Real-World Analogy *Comparison operators are like a judge's verdict. You present two values, the operator applies the rule, and Python hands down a verdict of True or False. The verdict then guides the program's next move.* |
| :---- |

**💻  Code Example**

| score \= 80 |
| :---- |
| high\_score \= 100 |
|   |
| print(score \== high\_score)   \# False |
| print(score \!= high\_score)   \# True |
| print(score \> 50\)            \# True |
| print(score \<= high\_score)   \# True |
| print(score \>= 80\)           \# True |

**🔍  Code Explanation**

▸  Each comparison returns True or False based on the relationship between the two values.

▸  score \== high\_score checks if 80 equals 100 — it does not, so False.

▸  score \!= high\_score checks if they are different — they are, so True.

| ⚠️  Common Mistake Writing if score \= 100 instead of if score \== 100\. A single \= is assignment, not comparison. Python will raise a SyntaxError and remind you to use \==. |
| :---- |

**⭐  Lesson Reward: \+10 XP**

| 📝  Assessment — Fill in the Correct Operator |
| :---- |
| **Question:** Fill in the blank to check if 'lives' is not equal to zero:if lives \_\_\_\_\_ 0:    print('Game over') **✅  Correct Answer: \!=** 💡  The \!= operator means 'not equal to'. The condition lives \!= 0 is True whenever lives is any value other than 0, triggering the game over message. |

| BEGINNER | *Module 2 — Program Logic* |
| :---: | :---- |

## **Logical Operators: and, or, not**

| 🎯  Learning Goal Learn to combine multiple conditions into a single logical expression. |
| :---- |

**📖  Theory**

Logical operators let you combine Boolean values. Python has three: and, or, and not.

and returns True only if both conditions are True. If either condition is False, the result is False.

or returns True if at least one condition is True. Only when both are False does or return False.

not inverts a Boolean value — not True becomes False, and not False becomes True.

| 💡  Real-World Analogy *and is like a secure room that requires both a keycard AND a fingerprint. or is like an event that allows entry with either a ticket OR an invitation. not is a toggle switch that flips the current state.* |
| :---- |

**💻  Code Example**

| is\_logged\_in \= True |
| :---- |
| has\_streak \= False |
|   |
| print(is\_logged\_in and has\_streak)   \# False |
| print(is\_logged\_in or has\_streak)    \# True |
| print(not is\_logged\_in)              \# False |
|   |
| level \= 3 |
| xp \= 200 |
| if level \>= 3 and xp \>= 150: |
|     print('Advanced content unlocked\!') |

**🔍  Code Explanation**

▸  is\_logged\_in is True; has\_streak is False.

▸  True and False evaluates to False — both must be True for and to return True.

▸  True or False evaluates to True — at least one is True.

▸  not True evaluates to False — the value is inverted.

▸  The if at line 10 checks two conditions simultaneously with and.

| ⚠️  Common Mistake Using 'and' when 'or' is needed, or vice versa. Read the requirement carefully: 'both must be true' means and; 'at least one must be true' means or. |
| :---- |

**⭐  Lesson Reward: \+10 XP**

| 📝  Assessment — Multiple Choice |
| :---- |
| **Question:** What does this expression evaluate to?True and (not False) A.  True B.  False C.  None D.  Error **✅  Correct Answer: A — True** 💡  not False evaluates to True. Then True and True evaluates to True. Both parts must be True for and to return True. |

| BEGINNER | *Module 2 — Program Logic* |
| :---: | :---- |

## **Boolean Values**

| 🎯  Learning Goal Understand True and False as the foundation of decision-making in Python programs. |
| :---- |

**📖  Theory**

Boolean is a data type with exactly two possible values: True and False. Every condition in an if statement, every comparison, and every logical expression ultimately produces one of these two values.

Booleans are not just the words True and False. Many Python values are automatically treated as True or False in a Boolean context. Zero, empty strings, and empty lists are considered False. Non-zero numbers and non-empty collections are considered True.

In real applications, Booleans are used to represent states: is the user logged in, has the lesson been completed, is the subscription active, is the streak maintained.

| 💡  Real-World Analogy *A Boolean is like a light switch — it is either on (True) or off (False). Your program's decisions are controlled by checking which switches are on at any given moment.* |
| :---- |

**💻  Code Example**

| is\_completed \= True |
| :---- |
| is\_premium \= False |
|   |
| print(bool(0))       \# False |
| print(bool(1))       \# True |
| print(bool(''))      \# False  (empty string) |
| print(bool('hello')) \# True |
|   |
| if is\_completed: |
|     print('Lesson done\! XP awarded.') |

**🔍  Code Explanation**

▸  bool() converts a value to its Boolean equivalent.

▸  0 and empty strings are falsy — they evaluate to False.

▸  Any non-zero number and non-empty string is truthy — evaluates to True.

▸  Line 9: if is\_completed: is shorthand for if is\_completed \== True:.

| ⚠️  Common Mistake Writing if is\_completed \== True: instead of simply if is\_completed:. Both work, but the shorter form is more Pythonic. Worse is writing if is\_completed \== False: — use if not is\_completed: instead. |
| :---- |

**⭐  Lesson Reward: \+10 XP**

| 📝  Assessment — True or False |
| :---- |
| **Question:** Is this statement true or false? In Python, the value 0 is treated as False in a Boolean context. A.  True — 0 is treated as False B.  False — 0 is treated as True **✅  Correct Answer: A — True** 💡  Python treats 0, empty strings (''), empty lists (\[\]), and None as False (falsy values). Any non-zero number, non-empty string, or non-empty collection is treated as True. |

| BEGINNER | *Module 2 — Program Logic* |
| :---: | :---- |

## **Mini Project: Simple Score Calculator**

| 🎯  Learning Goal Combine variables, arithmetic, input, and conditions to build a small interactive score calculator. |
| :---- |

**📖  Theory**

This mini project brings together everything from the Beginner level. You will accept user input, perform arithmetic, evaluate conditions, and display a meaningful result.

The project scenario: a learner completes a quiz and enters their number of correct answers. The program calculates a percentage score, assigns an XP reward, and determines whether the quiz was passed.

This pattern — input, process, output with conditions — is the foundation of almost every interactive application.

| 💡  Real-World Analogy *This project is a miniature version of what Codiqo does when you finish a lesson quiz. Behind the scenes, a program receives your answers, calculates a result, decides whether you passed, and awards your XP. Now you are building that logic yourself.* |
| :---- |

**💻  Code Example**

| \# Codiqo Quiz Score Calculator |
| :---- |
| total \= int(input('Total questions: ')) |
| correct \= int(input('Correct answers: ')) |
|   |
| percentage \= (correct / total) \* 100 |
| print(f'Score: {percentage:.1f}%') |
|   |
| if percentage \>= 80: |
|     xp \= 100 |
|     print('Excellent\! \+100 XP') |
| elif percentage \>= 60: |
|     xp \= 60 |
|     print('Good job\! \+60 XP') |
| else: |
|     xp \= 20 |
|     print('Keep practicing\! \+20 XP') |

**🔍  Code Explanation**

▸  Lines 2-3: Accept two integers from the user.

▸  Line 5: Calculate the percentage score.

▸  Line 6: Display it with one decimal place using :.1f in the f-string.

▸  Lines 8-16: Award XP based on performance tier.

| ⚠️  Common Mistake Dividing before converting to int. If total and correct are still strings from input(), the division raises a TypeError. Always convert immediately with int(). |
| :---- |

**⭐  Lesson Reward: \+50 XP**

| 📝  Assessment — Guided Coding Task |
| :---- |
| **Question:** Modify the program so that it also prints 'Perfect score\!' if the percentage is exactly 100\. Add this as an additional condition before the existing if block. **✅  Correct Answer: Add: if percentage \== 100: print('Perfect score\!') before the main if/elif/else chain.** 💡  A separate if statement (not elif) for the perfect score check means it runs independently. Place it before the XP chain so both can trigger if needed, or incorporate it as the first condition in the chain. |

**🟡  Intermediate Level**

# **Module 3 — Data Collections**

| INTERMEDIATE | *Module 3 — Data Collections* |
| :---: | :---- |

## **Lists**

| 🎯  Learning Goal Understand lists as ordered, mutable collections and learn how to create and access them. |
| :---- |

**📖  Theory**

A list is an ordered collection of values stored under a single variable name. Lists can hold any mix of data types and can grow or shrink while a program runs.

Lists are defined with square brackets \[\]. Items are separated by commas. The list preserves the order of its items — the first item added stays first unless explicitly moved.

Lists are essential whenever a program needs to store multiple related values: a leaderboard of scores, a list of completed lessons, a set of quiz answers, or a collection of user achievements.

| 💡  Real-World Analogy *A list is like a numbered playlist. Each track has a position, and you can add new songs, remove old ones, or rearrange the order. The playlist remembers every entry and its place.* |
| :---- |

**💻  Code Example**

| lessons \= \['Variables', 'Data Types', 'Comments', 'print()'\] |
| :---- |
| scores \= \[85, 92, 78, 100, 67\] |
| mixed \= \['Maya', 3, True, 9.5\] |
|   |
| print(lessons)          \# entire list |
| print(len(scores))      \# 5 — number of items |

**🔍  Code Explanation**

▸  Line 1: A list of strings representing lesson names.

▸  Line 2: A list of integers representing quiz scores.

▸  Line 3: A list mixing different data types — Python allows this.

▸  Line 6: len() returns the number of items in the list.

| ⚠️  Common Mistake Confusing lists with strings. A list \['hello'\] is not the same as the string 'hello'. len(\['hello'\]) returns 1 (one item in the list), while len('hello') returns 5 (five characters in the string). |
| :---- |

**⭐  Lesson Reward: \+15 XP**

| 📝  Assessment — Single Choice |
| :---- |
| **Question:** What does len(\['apple', 'banana', 'cherry'\]) return? A.  19 (total characters) B.  3 (number of items) C.  0 (empty) D.  Error **✅  Correct Answer: B — 3** 💡  len() counts the number of items in the list, not the characters in the strings. There are 3 items in this list, so len() returns 3\. |

| INTERMEDIATE | *Module 3 — Data Collections* |
| :---: | :---- |

## **Indexes and Slices**

| 🎯  Learning Goal Learn how to access specific items using indexes and extract parts of a list using slicing. |
| :---- |

**📖  Theory**

Every item in a list has a numeric position called an index. Python indexes start at 0, not 1\. The first item is at index 0, the second at index 1, and so on.

You access an item by placing its index in square brackets after the list name. Python also supports negative indexes: \-1 refers to the last item, \-2 to the second to last.

Slicing extracts a portion of a list using the syntax list\[start:end\]. The slice includes items from start up to (but not including) end.

| 💡  Real-World Analogy *Indexes work like seat numbers in a cinema. If the first row is row 0, seat 0 is the leftmost seat. Slicing is like booking a range of seats — 'give me seats 2 through 5' — where Python counts from the start index up to but not including the end.* |
| :---- |

**💻  Code Example**

| lessons \= \['print()', 'Variables', 'Data Types', 'Comments', 'Math'\] |
| :---- |
|   |
| print(lessons\[0\])      \# print() |
| print(lessons\[2\])      \# Data Types |
| print(lessons\[-1\])     \# Math  (last item) |
|   |
| print(lessons\[1:4\])    \# \['Variables', 'Data Types', 'Comments'\] |
| print(lessons\[:3\])     \# first 3 items |
| print(lessons\[2:\])     \# from index 2 to end |

**🔍  Code Explanation**

▸  lessons\[0\] accesses the first item. lessons\[2\] accesses the third item.

▸  lessons\[-1\] accesses the last item without needing to know the length.

▸  lessons\[1:4\] returns items at indexes 1, 2, 3 — not 4\.

| ⚠️  Common Mistake Off-by-one errors. Since indexing starts at 0, lessons\[5\] on a 5-item list raises an IndexError. The last valid index is always len(list) \- 1\. |
| :---- |

**⭐  Lesson Reward: \+15 XP**

| 📝  Assessment — Output Prediction |
| :---- |
| **Question:** What does this code print?scores \= \[70, 85, 90, 55, 100\]print(scores\[-2\]) A.  55 B.  100 C.  90 D.  85 **✅  Correct Answer: A — 55** 💡  Negative indexes count from the end. \-1 is 100 (last), \-2 is 55 (second to last). So scores\[-2\] returns 55\. |

| INTERMEDIATE | *Module 3 — Data Collections* |
| :---: | :---- |

## **List Methods**

| 🎯  Learning Goal Practice modifying lists using built-in methods: append, remove, pop, and others. |
| :---- |

**📖  Theory**

Python lists have built-in methods that let you modify them in place. The most common are: append() to add an item to the end, remove() to delete a specific value, pop() to remove an item by index and return it, and insert() to add an item at a specific position.

These methods modify the original list. They do not create a new list. This is called mutation.

sort() and reverse() are also useful: sort() arranges items in ascending order (alphabetical for strings, numerical for numbers), and reverse() flips the order.

| 💡  Real-World Analogy *List methods are like the controls on a music queue. append() adds a song to the end. insert() puts a song at a specific position. remove() deletes a track by name. pop() removes the last item and hands it back to you.* |
| :---- |

**💻  Code Example**

| achievements \= \['first\_login', 'lesson\_1'\] |
| :---- |
|   |
| achievements.append('streak\_3') |
| print(achievements)    \# adds to end |
|   |
| achievements.insert(1, 'quiz\_pass') |
| print(achievements)    \# inserts at index 1 |
|   |
| achievements.remove('first\_login') |
| print(achievements)    \# removes by value |
|   |
| last \= achievements.pop() |
| print(last)            \# removed item returned |

**🔍  Code Explanation**

▸  append() adds 'streak\_3' to the end of the list.

▸  insert(1, 'quiz\_pass') places the value at index 1, shifting others right.

▸  remove() finds and deletes the first occurrence of 'first\_login'.

▸  pop() removes and returns the last item by default.

| ⚠️  Common Mistake Calling remove() with a value that is not in the list. This raises a ValueError. Always check if the value exists first using: if 'item' in my\_list: before removing. |
| :---- |

**⭐  Lesson Reward: \+15 XP**

| 📝  Assessment — Fill in the Missing Method |
| :---- |
| **Question:** Fill in the blank to add 'badge\_gold' to the end of the achievements list:achievements \_\_\_\_\_(   'badge\_gold'   ) **✅  Correct Answer: .append('badge\_gold')** 💡  append() is the standard method to add a single item to the end of a list. The full call is achievements.append('badge\_gold'). |

| INTERMEDIATE | *Module 3 — Data Collections* |
| :---: | :---- |

## **for Loop**

| 🎯  Learning Goal Learn how to use a for loop to repeat an action for every item in a collection. |
| :---- |

**📖  Theory**

A for loop iterates over a sequence — a list, string, or range — and runs its block of code once for each item. You do not need to know in advance how many items there are.

The loop variable (often named item, element, or something descriptive) takes on the value of each item in turn, from first to last.

range() is commonly used with for loops when you need a specific number of repetitions. range(5) produces the values 0, 1, 2, 3, 4\.

| 💡  Real-World Analogy *A for loop is like a teacher calling out names on an attendance list. For each name on the list, they call it out and mark it. They do not stop to count how many names are left — they just work through the list until it is done.* |
| :---- |

**💻  Code Example**

| lessons \= \['Variables', 'Loops', 'Functions'\] |
| :---- |
|   |
| for lesson in lessons: |
|     print(f'Studying: {lesson}') |
|   |
| \# Loop with range |
| for i in range(3): |
|     print(f'Round {i \+ 1}') |

**🔍  Code Explanation**

▸  Line 3: lesson takes the value of each item in 'lessons' in turn.

▸  Line 4: Runs once per item, printing each lesson name.

▸  Lines 7-8: range(3) generates 0, 1, 2\. i \+ 1 converts to 1, 2, 3 for display.

| ⚠️  Common Mistake Modifying the list you are iterating over inside the loop. This causes unpredictable behavior. If you need to modify a list while looping, iterate over a copy: for item in lessons\[:\]. |
| :---- |

**⭐  Lesson Reward: \+15 XP**

| 📝  Assessment — Arrange Code Lines |
| :---- |
| **Question:** Arrange these lines to print the total of all scores in the list:scores \= \[80, 90, 70\]total \= 0for score in scores:    total \+= scoreprint(total) A.  print(total) B.  total \= 0 C.  for score in scores: D.      total \+= score undefined.  scores \= \[80, 90, 70\] **✅  Correct Answer: scores \= \[80, 90, 70\] → total \= 0 → for score in scores: → total \+= score → print(total)** 💡  The list and accumulator variable are set up first. The loop adds each score to total. After the loop completes, the final total is printed. |

| INTERMEDIATE | *Module 3 — Data Collections* |
| :---: | :---- |

## **while Loop**

| 🎯  Learning Goal Understand how to repeat code based on a condition, and recognize the risk of infinite loops. |
| :---- |

**📖  Theory**

A while loop repeats its block as long as its condition remains True. Unlike a for loop, there is no collection to iterate over — the loop continues until something inside it changes the condition to False.

while loops are useful when you do not know in advance how many repetitions are needed: waiting for valid user input, retrying an action, or running a game loop.

The most important rule: something inside the loop must eventually make the condition False. If it never does, the loop runs forever — an infinite loop that freezes the program.

| 💡  Real-World Analogy *A while loop is like a vending machine waiting for the correct amount of money. It keeps asking 'has enough been inserted?' and only dispenses the item when the condition is finally met.* |
| :---- |

**💻  Code Example**

| attempts \= 0 |
| :---- |
| max\_attempts \= 3 |
|   |
| while attempts \< max\_attempts: |
|     print(f'Attempt {attempts \+ 1}') |
|     attempts \+= 1 |
|   |
| print('Done\!') |

**🔍  Code Explanation**

▸  attempts starts at 0\. The condition checks if it is less than 3\.

▸  Each iteration prints the attempt number and increments attempts by 1\.

▸  When attempts reaches 3, the condition is False and the loop ends.

▸  Line 8: 'Done\!' prints after the loop finishes.

| ⚠️  Common Mistake Forgetting to update the condition variable. If attempts \+= 1 is missing, the loop checks 0 \< 3 forever — an infinite loop. Always ensure something changes inside the loop. |
| :---- |

**⭐  Lesson Reward: \+15 XP**

| 📝  Assessment — Single Choice |
| :---- |
| **Question:** What will this code print?x \= 5while x \> 0:    print(x)    x \-= 2print('done') A.  5, 3, 1, done B.  5, 3, done C.  5, 4, 3, 2, 1, done D.  Infinite loop **✅  Correct Answer: A — 5, 3, 1, done** 💡  x starts at 5\. Each loop subtracts 2: 5 → 3 → 1 → \-1. When x reaches \-1, the condition x \> 0 is False and the loop exits. 'done' is then printed. |

| INTERMEDIATE | *Module 3 — Data Collections* |
| :---: | :---- |

## **Dictionaries**

| 🎯  Learning Goal Understand dictionaries as key-value data structures for organizing named information. |
| :---- |

**📖  Theory**

A dictionary stores data as key-value pairs. Instead of accessing items by index number, you access them by a meaningful key name. This makes dictionaries ideal for representing real-world objects.

Dictionaries are defined with curly braces {}. Each pair is written as key: value, separated by commas. Keys must be unique within a dictionary.

You access a value using its key in square brackets: dict\['key'\]. You can add, update, or delete entries. The get() method is safer because it returns None instead of raising a KeyError if the key is missing.

| 💡  Real-World Analogy *A dictionary is like a user profile page. Instead of data\[0\] and data\[1\], you access profile\['name'\] and profile\['xp'\]. The keys are labels that make the data self-describing.* |
| :---- |

**💻  Code Example**

| user \= { |
| :---- |
|     'username': 'Maya', |
|     'xp': 350, |
|     'level': 4, |
|     'is\_premium': True |
| } |
|   |
| print(user\['username'\])        \# Maya |
| print(user.get('streak', 0))   \# 0 (key missing, default returned) |
|   |
| user\['xp'\] \+= 50               \# update value |
| user\['badge'\] \= 'gold'         \# add new key |
| del user\['is\_premium'\]         \# remove key |

**🔍  Code Explanation**

▸  The dictionary represents a user object with four properties.

▸  user\['username'\] retrieves the value associated with the key 'username'.

▸  get('streak', 0\) safely returns 0 if 'streak' does not exist.

▸  Values can be updated, new keys added, and existing keys deleted.

| ⚠️  Common Mistake Using a key that does not exist with bracket notation. user\['streak'\] raises a KeyError if 'streak' is not in the dictionary. Use user.get('streak', 0\) to provide a safe default. |
| :---- |

**⭐  Lesson Reward: \+15 XP**

| 📝  Assessment — Fill in the Missing Key |
| :---- |
| **Question:** Complete the code to retrieve the player's level from the dictionary:player \= {'name': 'Alex', 'level': 7, 'xp': 500}print(player\[\_\_\_\_\_\]) **✅  Correct Answer: 'level'** 💡  Dictionary keys are strings (when defined as strings). To access the value 7, you use player\['level'\] — the key name in quotes inside square brackets. |

| INTERMEDIATE | *Module 3 — Data Collections* |
| :---: | :---- |

## **Tuples**

| 🎯  Learning Goal Understand tuples as ordered, immutable collections and learn when to use them instead of lists. |
| :---- |

**📖  Theory**

A tuple is similar to a list — it is an ordered collection of values accessed by index. The key difference is that tuples are immutable: once created, their contents cannot be changed.

Tuples are defined with parentheses () instead of square brackets. You can access items by index, slice them, and measure their length, but you cannot add, remove, or change items.

Use tuples when the data should not change: coordinates, color values, settings, or any grouped data that must remain constant throughout the program's lifetime.

| 💡  Real-World Analogy *A tuple is like a published book's ISBN and title — fixed facts that should never change. A list is like a to-do list that you update regularly. For data that is meant to stay permanent, a tuple is the right choice.* |
| :---- |

**💻  Code Example**

| coordinates \= (51.5074, \-0.1278)   \# London lat/lon |
| :---- |
| rgb\_red \= (255, 0, 0\) |
|   |
| print(coordinates\[0\])   \# 51.5074 |
| print(len(rgb\_red))     \# 3 |
|   |
| \# Tuples support unpacking |
| lat, lon \= coordinates |
| print(f'Latitude: {lat}') |

**🔍  Code Explanation**

▸  Tuples look like lists but use parentheses.

▸  Indexing and len() work the same as with lists.

▸  Tuple unpacking assigns each value to a separate variable in one line.

| ⚠️  Common Mistake Trying to modify a tuple. Writing coordinates\[0\] \= 48.8 raises a TypeError because tuples are immutable. If you need to change values, use a list instead. |
| :---- |

**⭐  Lesson Reward: \+10 XP**

| 📝  Assessment — Multiple Choice |
| :---- |
| **Question:** Which statement about tuples is correct? A.  Tuples use square brackets \[\] B.  Tuples can be modified after creation C.  Tuples are immutable — their values cannot be changed D.  Tuples cannot be indexed **✅  Correct Answer: C — Tuples are immutable** 💡  Tuples are defined with parentheses () and are immutable — you cannot add, remove, or change their values after creation. They support indexing, slicing, and len() just like lists. |

| INTERMEDIATE | *Module 3 — Data Collections* |
| :---: | :---- |

## **Sets**

| 🎯  Learning Goal Learn how sets store unique values and when to use them for membership testing and deduplication. |
| :---- |

**📖  Theory**

A set is an unordered collection of unique values. Unlike lists, sets cannot contain duplicates — if you add the same value twice, only one copy is kept.

Sets are defined with curly braces {} or the set() function. Because they are unordered, you cannot access items by index.

Sets are extremely efficient for checking whether a value exists (using in), for removing duplicates from a list, and for performing mathematical set operations like union, intersection, and difference.

| 💡  Real-World Analogy *A set is like a guest list where each person can only appear once. If you try to add the same person twice, the list stays the same. When you need to know if someone is on the list, checking is instant.* |
| :---- |

**💻  Code Example**

| completed \= {'lesson\_1', 'lesson\_2', 'lesson\_3'} |
| :---- |
| completed.add('lesson\_4') |
| completed.add('lesson\_1')   \# duplicate — ignored |
|   |
| print(len(completed))       \# still 4 |
| print('lesson\_2' in completed)   \# True |
|   |
| \# Deduplicate a list |
| scores \= \[85, 90, 85, 70, 90\] |
| unique\_scores \= set(scores) |
| print(unique\_scores)        \# {85, 90, 70} |

**🔍  Code Explanation**

▸  completed is a set with three lesson IDs.

▸  Adding 'lesson\_1' again has no effect — the set stays at 4 items after adding 'lesson\_4'.

▸  in checks membership in O(1) time — extremely fast regardless of set size.

▸  set() applied to a list removes all duplicate values.

| ⚠️  Common Mistake Expecting a set to maintain insertion order. Sets are unordered — print() may display items in any order. If order matters, use a list instead. |
| :---- |

**⭐  Lesson Reward: \+10 XP**

| 📝  Assessment — Output Prediction |
| :---- |
| **Question:** What is the length of the set after this code runs?s \= {1, 2, 3}s.add(2)s.add(4) A.  3 B.  4 C.  5 D.  Error **✅  Correct Answer: B — 4** 💡  The set starts with {1, 2, 3}. Adding 2 has no effect because 2 is already present. Adding 4 brings the count to 4 unique values: {1, 2, 3, 4}. |

# **Module 4 — Functions and Code Structure**

| INTERMEDIATE | *Module 4 — Functions and Code Structure* |
| :---: | :---- |

## **What is a Function?**

| 🎯  Learning Goal Understand functions as reusable named blocks of code that perform a specific task. |
| :---- |

**📖  Theory**

A function is a named block of code that performs a specific task. Instead of writing the same logic repeatedly, you define it once as a function and call it whenever you need it.

Functions are defined using the def keyword, followed by the function name, parentheses, and a colon. The code inside the function is indented.

The benefits of functions are: they reduce repetition (DRY — Don't Repeat Yourself), they make code easier to read by giving operations meaningful names, and they make programs easier to test and maintain.

| 💡  Real-World Analogy *A function is like a recipe. You write the recipe once — 'bake a cake: mix ingredients, pour into tin, bake 35 minutes'. Then whenever you want a cake, you follow the recipe rather than reinventing it. The function is the recipe; calling it is following the steps.* |
| :---- |

**💻  Code Example**

| def greet\_user(): |
| :---- |
|     print('Welcome to Codiqo\!') |
|     print('Start your learning streak today.') |
|   |
| \# Call the function |
| greet\_user() |
| greet\_user()   \# call it again — no rewriting needed |

**🔍  Code Explanation**

▸  def greet\_user(): defines the function. Nothing runs yet.

▸  The indented lines are the function body — they only run when called.

▸  greet\_user() on line 6 calls the function and executes its body.

▸  Calling it twice runs the same code twice without duplicating it.

| ⚠️  Common Mistake Defining a function but not calling it. A function definition only stores the code — it does not execute it. You must call the function by writing its name followed by parentheses. |
| :---- |

**⭐  Lesson Reward: \+15 XP**

| 📝  Assessment — Fill in the Missing Keyword |
| :---- |
| **Question:** Fill in the blank to define a function named 'show\_score':\_\_\_\_\_ show\_score():    print('Your score is 90') **✅  Correct Answer: def** 💡  The def keyword is used to define (create) a function in Python. Without def, Python does not know you are creating a function and raises a SyntaxError. |

| INTERMEDIATE | *Module 4 — Functions and Code Structure* |
| :---: | :---- |

## **Function Parameters**

| 🎯  Learning Goal Learn how functions receive input through parameters, making them flexible and reusable. |
| :---- |

**📖  Theory**

Parameters are variables listed inside the parentheses of a function definition. They act as placeholders for the values that will be passed in when the function is called.

When you call a function and provide values, those values are called arguments. The argument is assigned to the parameter inside the function.

A function can have multiple parameters. You can also give parameters default values, making them optional — if the caller does not provide that argument, the default is used.

| 💡  Real-World Analogy *A function with parameters is like a coffee order form. The form has fields: size, milk type, extra shots. Each time someone fills in the form, the barista uses those specific values to make that customer's drink. The form (function) is the same — only the filled-in values (arguments) change.* |
| :---- |

**💻  Code Example**

| def award\_xp(username, xp\_earned): |
| :---- |
|     print(f'{username} earned {xp\_earned} XP\!') |
|   |
| award\_xp('Maya', 50\) |
| award\_xp('Alex', 100\) |
|   |
| \# Default parameter |
| def level\_up(username, new\_level=1): |
|     print(f'{username} reached level {new\_level}') |
|   |
| level\_up('Sam')        \# uses default: level 1 |
| level\_up('Sam', 5\)     \# overrides default: level 5 |

**🔍  Code Explanation**

▸  award\_xp has two parameters: username and xp\_earned.

▸  Each call passes different arguments, producing a different message.

▸  new\_level=1 sets a default — if not provided, 1 is used.

| ⚠️  Common Mistake Passing arguments in the wrong order. award\_xp(50, 'Maya') would assign 50 to username and 'Maya' to xp\_earned. Python matches arguments to parameters by position. |
| :---- |

**⭐  Lesson Reward: \+15 XP**

| 📝  Assessment — Single Choice |
| :---- |
| **Question:** What does this function call print?def greet(name, points=10):    print(f'{name}: {points} pts')greet('Leo') A.  Leo: pts B.  Leo: 10 pts C.  Error — points not provided D.  Leo: 0 pts **✅  Correct Answer: B — Leo: 10 pts** 💡  Since no argument is provided for 'points', Python uses the default value of 10\. The output is 'Leo: 10 pts'. |

| INTERMEDIATE | *Module 4 — Functions and Code Structure* |
| :---: | :---- |

## **return**

| 🎯  Learning Goal Understand how functions send results back to the caller using the return statement. |
| :---- |

**📖  Theory**

A function that only contains print() statements shows output but does not produce a value you can use elsewhere. To make a function's result available to the rest of the program, you use return.

return exits the function immediately and sends a value back to wherever the function was called. The caller can assign this value to a variable, use it in an expression, or pass it to another function.

The key distinction: print() displays something on screen (for the human). return sends a value back to the program (for the code).

| 💡  Real-World Analogy *Imagine asking a friend to calculate the tip on a restaurant bill. If they just say the number out loud, only people nearby hear it (like print). If they write the number on a piece of paper and hand it back, you can use it — add it to the total, save it, or pass it on (like return).* |
| :---- |

**💻  Code Example**

| def calculate\_xp(correct, total): |
| :---- |
|     percentage \= (correct / total) \* 100 |
|     return percentage |
|   |
| result \= calculate\_xp(8, 10\) |
| print(f'You scored {result}%') |
|   |
| \# Use returned value in another calculation |
| bonus \= calculate\_xp(8, 10\) \* 2 |
| print(f'Bonus XP: {bonus}') |

**🔍  Code Explanation**

▸  The function calculates percentage and returns it — it does not print.

▸  Line 5: The returned value (80.0) is stored in 'result'.

▸  Line 9: The returned value is used directly in a multiplication expression.

| ⚠️  Common Mistake Forgetting to assign or use the return value. Calling calculate\_xp(8, 10\) without capturing the result means the value is calculated and immediately discarded. |
| :---- |

**⭐  Lesson Reward: \+15 XP**

| 📝  Assessment — Output Prediction |
| :---- |
| **Question:** What does this code print?def double(n):    return n \* 2x \= double(7)print(x \+ 1\) A.  14 B.  15 C.  7 D.  Error **✅  Correct Answer: B — 15** 💡  double(7) returns 14\. That value is stored in x. x \+ 1 is 14 \+ 1 \= 15\. The function returns a value, so it can be used in arithmetic. |

| INTERMEDIATE | *Module 4 — Functions and Code Structure* |
| :---: | :---- |

## **Scope**

| 🎯  Learning Goal Understand where variables can and cannot be accessed in a Python program. |
| :---- |

**📖  Theory**

Scope determines where in a program a variable is accessible. A variable created inside a function has local scope — it only exists within that function and is destroyed when the function returns.

A variable created at the top level of a script has global scope — it is accessible from anywhere in the file. However, reading a global variable from inside a function works, but modifying it requires the global keyword.

Keeping most variables local is good practice. It prevents accidental interference between parts of the program and makes functions predictable and self-contained.

| 💡  Real-World Analogy *Scope is like rooms in an office. Variables in the lobby (global) are visible to everyone. Variables in a private office (local) are only visible inside that room. People in private offices can look at the lobby noticeboard, but they cannot change it without special authorization.* |
| :---- |

**💻  Code Example**

| platform \= 'Codiqo'   \# global variable |
| :---- |
|   |
| def show\_info(): |
|     level \= 5          \# local variable |
|     print(platform)    \# can read global |
|     print(level) |
|   |
| show\_info() |
| print(platform)        \# global — accessible |
| \# print(level)         \# ERROR: level not defined here |

**🔍  Code Explanation**

▸  platform is a global variable — accessible inside and outside functions.

▸  level is a local variable — it only exists inside show\_info().

▸  Attempting to print(level) outside the function raises a NameError.

| ⚠️  Common Mistake Creating a variable inside a function and expecting to use it outside. Local variables are invisible outside their function. Return the value instead if you need it elsewhere. |
| :---- |

**⭐  Lesson Reward: \+10 XP**

| 📝  Assessment — Multiple Choice |
| :---- |
| **Question:** What happens if you try to access a local variable outside the function that created it? A.  It returns None B.  It raises a NameError C.  It returns 0 D.  It works fine **✅  Correct Answer: B — NameError** 💡  Local variables only exist within their function. Once the function returns, the variable is destroyed. Accessing it outside raises a NameError: name 'variable' is not defined. |

| INTERMEDIATE | *Module 4 — Functions and Code Structure* |
| :---: | :---- |

## **Error Handling with try / except**

| 🎯  Learning Goal Learn how to prevent program crashes using try/except to handle errors gracefully. |
| :---- |

**📖  Theory**

When Python encounters an error during execution, it raises an exception — a signal that something went wrong. Without handling, the exception crashes the program and displays a traceback.

A try/except block lets you intercept exceptions before they crash the program. Code that might fail goes inside the try block. If an exception occurs, Python jumps to the matching except block instead of crashing.

You can catch specific exception types (like ValueError, TypeError, or ZeroDivisionError) or use a bare except to catch any exception. Catching specific types is better practice.

| 💡  Real-World Analogy *try/except is like a safety net under a tightrope walker. The performer (the code) attempts the crossing (the try block). If they fall (an exception occurs), the net (the except block) catches them safely instead of letting them hit the ground.* |
| :---- |

**💻  Code Example**

| try: |
| :---- |
|     age \= int(input('Enter your age: ')) |
|     print(f'You are {age} years old.') |
| except ValueError: |
|     print('Please enter a valid number.') |
|   |
| \# Multiple except blocks |
| try: |
|     result \= 10 / int(input('Divisor: ')) |
|     print(result) |
| except ValueError: |
|     print('Not a number\!') |
| except ZeroDivisionError: |
|     print('Cannot divide by zero\!') |

**🔍  Code Explanation**

▸  The try block attempts to convert input to int. If the input is 'hello', a ValueError occurs.

▸  Instead of crashing, Python runs the except block and prints the friendly message.

▸  Multiple except blocks handle different exception types independently.

| ⚠️  Common Mistake Catching Exception or using a bare except: without logging. This swallows all errors silently, making debugging extremely difficult. Always catch specific exceptions. |
| :---- |

**⭐  Lesson Reward: \+15 XP**

| 📝  Assessment — Choose the Correct except Block |
| :---- |
| **Question:** The user types 'abc' when a number is expected. Which except block should handle this?try:    x \= int(input('Number: '))except \_\_\_\_\_:    print('Invalid input') A.  except ZeroDivisionError: B.  except TypeError: C.  except ValueError: D.  except IndexError: **✅  Correct Answer: C — except ValueError:** 💡  int('abc') raises a ValueError because 'abc' cannot be converted to an integer. ValueError is the correct exception to catch for invalid type conversion from user input. |

| INTERMEDIATE | *Module 4 — Functions and Code Structure* |
| :---: | :---- |

## **Mini Project: User XP Tracker**

| 🎯  Learning Goal Build a simple XP tracking system combining functions, dictionaries, conditions, and error handling. |
| :---- |

**📖  Theory**

This mini project consolidates all Intermediate concepts. You will create a system that stores user XP in a dictionary, provides functions to award XP and check level, and handles potential errors safely.

The project demonstrates a pattern common in real applications: data stored in a structure (dictionary), operations organized as functions, and input validated with try/except.

Thinking this way — separate data from logic, name operations clearly, handle failure gracefully — is the foundation of professional Python development.

| 💡  Real-World Analogy *This project is a simplified version of Codiqo's own backend. When you complete a lesson, the platform updates your XP in a database, checks if you leveled up, and displays a result. You are now building that logic from scratch.* |
| :---- |

**💻  Code Example**

| users \= {} |
| :---- |
|   |
| def add\_user(name): |
|     users\[name\] \= {'xp': 0, 'level': 1} |
|   |
| def award\_xp(name, amount): |
|     if name not in users: |
|         print('User not found.') |
|         return |
|     users\[name\]\['xp'\] \+= amount |
|     check\_level(name) |
|   |
| def check\_level(name): |
|     xp \= users\[name\]\['xp'\] |
|     users\[name\]\['level'\] \= xp // 100 \+ 1 |
|     print(f"{name}: {xp} XP — Level {users\[name\]\['level'\]}") |
|   |
| add\_user('Maya') |
| award\_xp('Maya', 120\) |
| award\_xp('Maya', 50\) |

**🔍  Code Explanation**

▸  users is a global dictionary mapping names to profile dicts.

▸  add\_user() initializes a new user with 0 XP and level 1\.

▸  award\_xp() validates the user exists, adds XP, then calls check\_level().

▸  check\_level() recalculates and displays the current level: every 100 XP \= 1 level.

| ⚠️  Common Mistake Not checking if the user exists before accessing users\[name\]. Accessing a missing key raises a KeyError. Always validate existence first with if name not in users. |
| :---- |

**⭐  Lesson Reward: \+75 XP**

| 📝  Assessment — Guided Coding Task |
| :---- |
| **Question:** Extend the XP tracker: add a function 'show\_all\_users()' that loops through the users dictionary and prints each user's name, XP, and level. **✅  Correct Answer: def show\_all\_users():    for name, data in users.items():        print(f"{name}: {data\['xp'\]} XP, Level {data\['level'\]}")** 💡  dict.items() returns key-value pairs. Each pair is unpacked into 'name' and 'data'. The data dictionary is then accessed by key to retrieve XP and level. |

**🔴  Advanced Level**

# **Module 5 — Writing Code Like a Developer**

| ADVANCED | *Module 5 — Writing Code Like a Developer* |
| :---: | :---- |

## **List Comprehension**

| 🎯  Learning Goal Write concise, readable list transformations using Python's list comprehension syntax. |
| :---- |

**📖  Theory**

List comprehension is a compact way to create a new list by transforming or filtering an existing iterable in a single line. It replaces a for loop that builds a list step by step.

The syntax is: \[expression for item in iterable\] or \[expression for item in iterable if condition\]. Python evaluates the expression for each item (optionally filtered) and collects the results into a new list.

List comprehensions are valued for their readability when the transformation is simple. For complex multi-step logic, a regular for loop is often clearer.

| 💡  Real-World Analogy *List comprehension is like a factory conveyor belt with a filter. Items go in, a transformation is applied to each one that passes the filter, and the processed items come out as a new collection — all in one automated pass.* |
| :---- |

**💻  Code Example**

| scores \= \[45, 82, 91, 38, 76, 60\] |
| :---- |
|   |
| \# Regular loop approach |
| passing \= \[\] |
| for s in scores: |
|     if s \>= 60: |
|         passing.append(s) |
|   |
| \# List comprehension — same result |
| passing \= \[s for s in scores if s \>= 60\] |
| print(passing)    \# \[82, 91, 76, 60\] |
|   |
| \# Transform: multiply each score by 1.1 |
| boosted \= \[round(s \* 1.1) for s in scores\] |
| print(boosted) |

**🔍  Code Explanation**

▸  Lines 4-7: Traditional loop that filters and builds a list manually.

▸  Line 10: Equivalent list comprehension — more concise.

▸  Line 14: Transforms every score by multiplying and rounding — no if condition needed.

| ⚠️  Common Mistake Using list comprehension for very complex logic with multiple conditions or nested operations. When the expression grows long, a regular loop is more readable and maintainable. |
| :---- |

**⭐  Lesson Reward: \+20 XP**

| 📝  Assessment — Output Prediction |
| :---- |
| **Question:** What does this code print?words \= \['hello', 'world', 'codiqo'\]result \= \[w.upper() for w in words if len(w) \> 5\]print(result) A.  \['HELLO', 'WORLD', 'CODIQO'\] B.  \['CODIQO'\] C.  \['WORLD', 'CODIQO'\] D.  \['HELLO', 'CODIQO'\] **✅  Correct Answer: B — \['CODIQO'\]** 💡  Only 'codiqo' has more than 5 characters (6). 'hello' and 'world' each have 5 characters, which does not satisfy len(w) \> 5\. 'codiqo'.upper() becomes 'CODIQO'. |

| ADVANCED | *Module 5 — Writing Code Like a Developer* |
| :---: | :---- |

## **Lambda Functions**

| 🎯  Learning Goal Understand lambda as a concise way to write small, anonymous functions for transformations and sorting. |
| :---- |

**📖  Theory**

A lambda function is a small, anonymous function defined in a single line using the lambda keyword. It can take any number of arguments but can only contain a single expression.

Lambdas are not meant to replace full functions. They are used when you need a short, throwaway function — most often as an argument to another function like sorted(), map(), or filter().

The syntax is: lambda parameters: expression. The expression is evaluated and returned automatically.

| 💡  Real-World Analogy *A lambda is like a sticky note instruction rather than a printed manual. If someone asks you to sort a stack of cards by their number, you do not write a whole procedure — you just say 'by number'. That quick instruction is the lambda.* |
| :---- |

**💻  Code Example**

| \# Regular function |
| :---- |
| def double(x): |
|     return x \* 2 |
|   |
| \# Equivalent lambda |
| double \= lambda x: x \* 2 |
| print(double(5))    \# 10 |
|   |
| \# Lambda in sorted() |
| users \= \[('Maya', 350), ('Alex', 500), ('Sam', 200)\] |
| sorted\_users \= sorted(users, key=lambda u: u\[1\]) |
| print(sorted\_users)    \# sorted by XP ascending |

**🔍  Code Explanation**

▸  Lines 2-3 and line 6 define identical functions — one with def, one with lambda.

▸  Line 11: sorted() uses the lambda to extract the XP value (u\[1\]) as the sort key.

▸  Each user tuple is compared by its second element (XP) instead of the first (name).

| ⚠️  Common Mistake Using lambda for complex, multi-step logic. Lambda accepts only one expression — no if/else blocks, no multiple lines. For anything beyond a simple transformation, define a proper function with def. |
| :---- |

**⭐  Lesson Reward: \+20 XP**

| 📝  Assessment — Single Choice |
| :---- |
| **Question:** What does this code print?f \= lambda x, y: x \*\* yprint(f(2, 10)) A.  20 B.  12 C.  1024 D.  Error **✅  Correct Answer: C — 1024** 💡  The lambda takes two arguments and raises x to the power of y. 2 \*\* 10 equals 1024\. |

| ADVANCED | *Module 5 — Writing Code Like a Developer* |
| :---: | :---- |

## **map, filter, sorted**

| 🎯  Learning Goal Use Python's built-in functional tools to transform, filter, and order data efficiently. |
| :---- |

**📖  Theory**

map(function, iterable) applies a function to every item in an iterable and returns an iterator of results. It is the functional equivalent of a list comprehension without a filter.

filter(function, iterable) keeps only the items for which the function returns True. It is the functional equivalent of a list comprehension with an if condition.

sorted(iterable, key=..., reverse=...) returns a new sorted list without modifying the original. The key parameter accepts a function (often a lambda) that extracts the comparison value from each item.

| 💡  Real-World Analogy *map is an assembly line that transforms each product. filter is a quality check that keeps only products meeting a standard. sorted is a distribution center that arranges products before shipping.* |
| :---- |

**💻  Code Example**

| scores \= \[45, 82, 91, 38, 76\] |
| :---- |
|   |
| \# map — apply a function to every item |
| boosted \= list(map(lambda s: round(s \* 1.1), scores)) |
| print(boosted) |
|   |
| \# filter — keep items matching a condition |
| passing \= list(filter(lambda s: s \>= 60, scores)) |
| print(passing)    \# \[82, 91, 76\] |
|   |
| \# sorted — order without modifying original |
| top \= sorted(scores, reverse=True) |
| print(top)        \# descending |

**🔍  Code Explanation**

▸  map() and filter() return iterators — wrap with list() to see the results.

▸  boosted applies a 10% increase and rounds each score.

▸  passing keeps only scores \>= 60\.

▸  sorted(reverse=True) orders from highest to lowest.

| ⚠️  Common Mistake Forgetting to wrap map() and filter() in list(). Without it, you get a map or filter object, not a list. These objects are lazy — they only compute values when iterated. |
| :---- |

**⭐  Lesson Reward: \+20 XP**

| 📝  Assessment — Match Function to Purpose |
| :---- |
| **Question:** Match each tool to its correct description:map()  /  filter()  /  sorted()1. Returns a new ordered list2. Transforms every item in a collection3. Keeps only items that meet a condition **✅  Correct Answer: map() → 2 (transforms every item) | filter() → 3 (keeps matching items) | sorted() → 1 (returns ordered list)** 💡  map() applies a function to each item. filter() selects items where the function returns True. sorted() arranges items in a new list, leaving the original unchanged. |

| ADVANCED | *Module 5 — Writing Code Like a Developer* |
| :---: | :---- |

## **Working with Files**

| 🎯  Learning Goal Learn how Python reads from and writes to text files safely using the with statement. |
| :---- |

**📖  Theory**

Python can read and write files using the built-in open() function. You specify a filename and a mode: 'r' for reading, 'w' for writing (overwrites), 'a' for appending, and 'rb'/'wb' for binary data.

The with statement is the recommended way to work with files. It automatically closes the file when the block exits — even if an error occurs. This prevents resource leaks.

Reading: file.read() returns the entire content as a string. file.readlines() returns a list of lines. Writing: file.write() writes a string; use \\n for new lines.

| 💡  Real-World Analogy *Opening a file without with is like checking out a library book and forgetting to return it. The with statement is a library system that automatically reclaims the book when you are done, no matter what happens.* |
| :---- |

**💻  Code Example**

| \# Write to a file |
| :---- |
| with open('progress.txt', 'w') as f: |
|     f.write('Maya: Level 4, 350 XP\\n') |
|     f.write('Alex: Level 6, 580 XP\\n') |
|   |
| \# Read from a file |
| with open('progress.txt', 'r') as f: |
|     content \= f.read() |
|     print(content) |
|   |
| \# Read line by line |
| with open('progress.txt', 'r') as f: |
|     for line in f: |
|         print(line.strip()) |

**🔍  Code Explanation**

▸  open('progress.txt', 'w') creates the file (or overwrites it). The as f gives it the alias f.

▸  f.write() writes strings. \\n adds a newline character.

▸  open in 'r' mode reads the file. f.read() returns the entire content.

▸  Iterating over f yields one line at a time. strip() removes trailing whitespace.

| ⚠️  Common Mistake Using 'w' mode when you want to add to an existing file. 'w' deletes all existing content before writing. Use 'a' (append) mode to add to a file without erasing it. |
| :---- |

**⭐  Lesson Reward: \+20 XP**

| 📝  Assessment — Fill in the Missing File Mode |
| :---- |
| **Question:** Fill in the blank to open a file for appending without erasing existing content:with open('log.txt', \_\_\_\_\_) as f:    f.write('New entry\\n') **✅  Correct Answer: 'a'** 💡  The 'a' mode opens the file in append mode. New data is added to the end of the existing content. Using 'w' would erase everything already in the file before writing. |

| ADVANCED | *Module 5 — Writing Code Like a Developer* |
| :---: | :---- |

## **Modules and Imports**

| 🎯  Learning Goal Understand how to organize code into modules and use Python's standard library. |
| :---- |

**📖  Theory**

As programs grow, keeping all code in one file becomes unmanageable. Python lets you split code into modules — separate .py files — and import them where needed.

import module\_name loads a module. You then access its contents using module\_name.function\_name. from module\_name import function\_name imports only a specific item, letting you call it without the module prefix.

Python's standard library provides ready-made modules for common tasks: math for mathematics, random for random values, datetime for dates and times, os for file system operations, and json for data serialization.

| 💡  Real-World Analogy *Modules are like specialized toolboxes. Instead of carrying every tool in your pockets, you store them in labeled toolboxes and grab the right box when needed. import is how you open a toolbox and use its contents.* |
| :---- |

**💻  Code Example**

| import math |
| :---- |
| import random |
| from datetime import datetime |
|   |
| print(math.sqrt(144))      \# 12.0 |
| print(math.pi)             \# 3.14159... |
|   |
| xp\_bonus \= random.randint(10, 50\) |
| print(f'Bonus XP: {xp\_bonus}') |
|   |
| now \= datetime.now() |
| print(f'Session started: {now.strftime("%H:%M")}') |

**🔍  Code Explanation**

▸  import math gives access to all functions in the math module.

▸  from datetime import datetime imports only the datetime class.

▸  random.randint(10, 50\) returns a random integer between 10 and 50 inclusive.

▸  strftime() formats the datetime as a readable string.

| ⚠️  Common Mistake Using from module import \* — this imports everything from a module into your namespace without labels. It can cause name conflicts and makes it unclear where functions come from. Always import specifically. |
| :---- |

**⭐  Lesson Reward: \+20 XP**

| 📝  Assessment — Single Choice |
| :---- |
| **Question:** Which import statement lets you call sqrt(16) directly without the module prefix? A.  import math B.  import math.sqrt C.  from math import sqrt D.  import sqrt from math **✅  Correct Answer: C — from math import sqrt** 💡  from math import sqrt imports only the sqrt function into the local namespace, so you call it as sqrt(16). With import math, you must write math.sqrt(16). |

| ADVANCED | *Module 5 — Writing Code Like a Developer* |
| :---: | :---- |

## **Classes and Objects**

| 🎯  Learning Goal Understand classes as blueprints and objects as instances of those blueprints. |
| :---- |

**📖  Theory**

A class is a template that defines the data (attributes) and behavior (methods) of a type of object. An object is a specific instance created from that class.

Classes are defined with the class keyword. The \_\_init\_\_ method (the constructor) is called automatically when a new object is created — it initializes the object's attributes using self.

self is a reference to the object being created or used. Every method in a class receives self as its first parameter, giving the method access to the object's attributes.

| 💡  Real-World Analogy *A class is like a blueprint for a building. The blueprint defines rooms, measurements, and features. Each actual building constructed from that blueprint is an object — a unique instance with the same structure but its own specific values.* |
| :---- |

**💻  Code Example**

| class User: |
| :---- |
|     def \_\_init\_\_(self, username, xp=0): |
|         self.username \= username |
|         self.xp \= xp |
|         self.level \= 1 |
|   |
|     def show\_profile(self): |
|         print(f'{self.username} — XP: {self.xp} — Level: {self.level}') |
|   |
| \# Create instances |
| user1 \= User('Maya', 350\) |
| user2 \= User('Alex') |
|   |
| user1.show\_profile() |
| user2.show\_profile() |

**🔍  Code Explanation**

▸  \_\_init\_\_ runs automatically when User('Maya', 350\) is called.

▸  self.username, self.xp, and self.level store instance-specific data.

▸  show\_profile() is a method — a function that belongs to the User class.

▸  user1 and user2 are independent objects — changing one does not affect the other.

| ⚠️  Common Mistake Forgetting self in method definitions. A method without self cannot access the object's attributes. Attempting to access username without self.username causes a NameError. |
| :---- |

**⭐  Lesson Reward: \+20 XP**

| 📝  Assessment — Choose the Correct Class Structure |
| :---- |
| **Question:** Which correctly defines a class 'Course' with a title and a method to print it? A.  class Course: title \= '' def show(): print(title) B.  class Course:  def \_\_init\_\_(self, title):    self.title \= title  def show(self):    print(self.title) C.  def Course(title): self.title \= title D.  Course \= class: def init(title): self.title \= title **✅  Correct Answer: B — class with \_\_init\_\_ and self** 💡  A proper class uses class keyword, \_\_init\_\_ for initialization with self, and self.attribute to store data. Methods must include self as the first parameter to access instance attributes. |

| ADVANCED | *Module 5 — Writing Code Like a Developer* |
| :---: | :---- |

## **Class Methods**

| 🎯  Learning Goal Learn how methods give objects behavior and how self connects methods to instance data. |
| :---- |

**📖  Theory**

Methods are functions defined inside a class. They define what objects of that class can do. Every instance method receives self as its first parameter — a reference to the specific object being operated on.

Methods can read and modify the object's attributes through self. They can also call other methods using self.method\_name().

Well-designed methods perform a single, clear action. A User object might have award\_xp(), level\_up(), and reset\_streak() — each responsible for one aspect of behavior.

| 💡  Real-World Analogy *Methods are like the buttons on a device. A User object might have buttons: award\_xp, level\_up, reset. Pressing a button (calling a method) triggers a specific action on that particular device (object).* |
| :---- |

**💻  Code Example**

| class User: |
| :---- |
|     def \_\_init\_\_(self, username): |
|         self.username \= username |
|         self.xp \= 0 |
|         self.level \= 1 |
|   |
|     def award\_xp(self, amount): |
|         self.xp \+= amount |
|         print(f'+{amount} XP awarded to {self.username}') |
|         self.\_check\_level() |
|   |
|     def \_check\_level(self): |
|         new\_level \= self.xp // 100 \+ 1 |
|         if new\_level \> self.level: |
|             self.level \= new\_level |
|             print(f'{self.username} reached Level {self.level}\!') |
|   |
| u \= User('Maya') |
| u.award\_xp(120) |
| u.award\_xp(50) |

**🔍  Code Explanation**

▸  award\_xp() modifies self.xp and calls self.\_check\_level().

▸  \_check\_level() is a private helper method (underscore prefix signals internal use).

▸  The level is recalculated every time XP is awarded — clean, encapsulated logic.

| ⚠️  Common Mistake Calling a method without its object. Writing award\_xp(50) instead of u.award\_xp(50) causes a NameError — methods must be called on an object instance. |
| :---- |

**⭐  Lesson Reward: \+20 XP**

| 📝  Assessment — Fill in the Missing Method Call |
| :---- |
| **Question:** Fill in the blank to call the award\_xp method on the user object with 75 XP:user \= User('Sam')user.\_\_\_\_\_(75) **✅  Correct Answer: award\_xp(75)** 💡  Methods are called using dot notation: object.method(arguments). The full call is user.award\_xp(75). Python automatically passes the object as self. |

| ADVANCED | *Module 5 — Writing Code Like a Developer* |
| :---: | :---- |

## **Inheritance**

| 🎯  Learning Goal Understand inheritance as a way to build new classes that extend and specialize existing ones. |
| :---- |

**📖  Theory**

Inheritance lets a new class (child class) acquire the attributes and methods of an existing class (parent class). The child class can use inherited methods as-is, override them with new behavior, or add entirely new methods.

To inherit from a class, write the parent class name in parentheses after the child class name: class Child(Parent). The child's \_\_init\_\_ should call super().\_\_init\_\_() to initialize the parent's setup.

Inheritance models 'is-a' relationships. A PremiumUser is a User. An AdminUser is a User. Each extends the User blueprint with additional features specific to that type.

| 💡  Real-World Analogy *Inheritance is like a job title hierarchy. A SeniorDeveloper inherits all the skills of a Developer but adds additional responsibilities and capabilities on top. They do not start from scratch — they extend what already exists.* |
| :---- |

**💻  Code Example**

| class User: |
| :---- |
|     def \_\_init\_\_(self, username, xp=0): |
|         self.username \= username |
|         self.xp \= xp |
|   |
|     def show(self): |
|         print(f'{self.username}: {self.xp} XP') |
|   |
| class PremiumUser(User): |
|     def \_\_init\_\_(self, username, xp=0): |
|         super().\_\_init\_\_(username, xp) |
|         self.is\_premium \= True |
|   |
|     def show(self): |
|         super().show() |
|         print('  ✦ Premium member') |
|   |
| u \= PremiumUser('Maya', 500\) |
| u.show() |

**🔍  Code Explanation**

▸  PremiumUser(User) inherits everything from User.

▸  super().\_\_init\_\_() calls User's \_\_init\_\_ to set username and xp.

▸  PremiumUser adds self.is\_premium and overrides show() with extended output.

▸  super().show() calls the parent's show() before adding the premium label.

| ⚠️  Common Mistake Forgetting to call super().\_\_init\_\_(). Without it, the parent class attributes (username, xp) are never initialized, causing AttributeError when you try to access them. |
| :---- |

**⭐  Lesson Reward: \+25 XP**

| 📝  Assessment — Arrange Code Lines |
| :---- |
| **Question:** Arrange these lines to create an AdminUser class that inherits from User and adds an 'admin\_level' attribute set to 10\. A.  class AdminUser(User): B.      def \_\_init\_\_(self, username): C.          super().\_\_init\_\_(username) D.          self.admin\_level \= 10 **✅  Correct Answer: class AdminUser(User): → def \_\_init\_\_(self, username): → super().\_\_init\_\_(username) → self.admin\_level \= 10** 💡  The class definition comes first, then \_\_init\_\_ with proper indentation. super().\_\_init\_\_() initializes the parent before the child adds its own attributes. |

