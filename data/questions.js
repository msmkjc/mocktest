const questions = [
  // --- Python Syntax ---
  {
    q: "Which symbol is used for single-line comments in Python?",
    options: ["//", "#", "/*"],
    answer: "#"
  },
  {
    q: "What is the correct file extension for Python files?",
    options: [".pt", ".py", ".pyt"],
    answer: ".py"
  },
  {
    q: "Which of the following is a valid Python variable name?",
    options: ["2variable", "_my_var", "my-var"],
    answer: "_my_var"
  },
  {
    q: "How do you end a block of code in Python?",
    options: ["Using curly braces {}", "Using indentation", "Using the 'end' keyword"],
    answer: "Using indentation"
  },
  {
    q: "What does the 'pass' statement do in Python?",
    options: ["Exits the program", "Does nothing; acts as a placeholder", "Skips to the next iteration"],
    answer: "Does nothing; acts as a placeholder"
  },

  // --- Variables and Data Types ---
  {
    q: "What is the output of: type(3.14)?",
    options: ["<class 'int'>", "<class 'float'>", "<class 'double'>"],
    answer: "<class 'float'>"
  },
  {
    q: "Which of the following is a boolean value in Python?",
    options: ["'True'", "1==1", "Both are valid booleans"],
    answer: "Both are valid booleans"
  },
  {
    q: "What is the output of: type(None)?",
    options: ["<class 'null'>", "<class 'NoneType'>", "<class 'undefined'>"],
    answer: "<class 'NoneType'>"
  },
  {
    q: "Which operator is used for integer division in Python?",
    options: ["/", "//", "%"],
    answer: "//"
  },
  {
    q: "What will x = 5; x += 3 give for x?",
    options: ["5", "3", "8"],
    answer: "8"
  },

  // --- Loops and Conditionals ---
  {
    q: "What is the output of: for i in range(3): print(i)?",
    options: ["1 2 3", "0 1 2", "0 1 2 3"],
    answer: "0 1 2"
  },
  {
    q: "Which keyword is used to skip the rest of a loop iteration?",
    options: ["skip", "continue", "next"],
    answer: "continue"
  },
  {
    q: "What does the 'break' statement do in a loop?",
    options: ["Pauses execution temporarily", "Exits the loop immediately", "Restarts the loop"],
    answer: "Exits the loop immediately"
  },
  {
    q: "Which of the following is the correct syntax for a while loop in Python?",
    options: ["while x > 0:", "while (x > 0)", "While x > 0 do:"],
    answer: "while x > 0:"
  },
  {
    q: "What is the output of: x = 10; print('Yes') if x > 5 else print('No')?",
    options: ["No", "Yes", "Error"],
    answer: "Yes"
  },
  {
    q: "What keyword is used along with 'if' for multiple conditions?",
    options: ["else if", "elsif", "elif"],
    answer: "elif"
  },

  // --- Functions and Modules ---
  {
    q: "How do you define a function in Python?",
    options: ["function myFunc():", "def myFunc():", "func myFunc():"],
    answer: "def myFunc():"
  },
  {
    q: "What keyword is used to return a value from a function?",
    options: ["send", "output", "return"],
    answer: "return"
  },
  {
    q: "What is a lambda function in Python?",
    options: ["A function with no name", "A function that loops forever", "A built-in Python function"],
    answer: "A function with no name"
  },
  {
    q: "How do you import the 'math' module in Python?",
    options: ["include math", "import math", "require math"],
    answer: "import math"
  },
  {
    q: "What does *args allow in a function definition?",
    options: ["Only keyword arguments", "A variable number of positional arguments", "No arguments at all"],
    answer: "A variable number of positional arguments"
  },
  {
    q: "Which built-in function returns the length of an object?",
    options: ["size()", "count()", "len()"],
    answer: "len()"
  },

  // --- Lists ---
  {
    q: "How do you create an empty list in Python?",
    options: ["list = {}", "list = []", "list = ()"],
    answer: "list = []"
  },
  {
    q: "What method adds an element to the end of a list?",
    options: [".add()", ".push()", ".append()"],
    answer: ".append()"
  },
  {
    q: "What is the index of the first element in a Python list?",
    options: ["1", "-1", "0"],
    answer: "0"
  },
  {
    q: "How do you remove the last element from a list?",
    options: ["list.remove()", "list.pop()", "list.delete()"],
    answer: "list.pop()"
  },
  {
    q: "What does list[1:3] return for list = [10, 20, 30, 40]?",
    options: ["[10, 20]", "[20, 30]", "[20, 30, 40]"],
    answer: "[20, 30]"
  },

  // --- Tuples ---
  {
    q: "How do you create a tuple in Python?",
    options: ["t = [1, 2, 3]", "t = (1, 2, 3)", "t = {1, 2, 3}"],
    answer: "t = (1, 2, 3)"
  },
  {
    q: "Which of the following is TRUE about tuples?",
    options: ["Tuples are mutable", "Tuples are immutable", "Tuples cannot store strings"],
    answer: "Tuples are immutable"
  },
  {
    q: "How do you create a tuple with a single element?",
    options: ["t = (1)", "t = (1,)", "t = [1,]"],
    answer: "t = (1,)"
  },

  // --- Dictionaries ---
  {
    q: "How do you create an empty dictionary in Python?",
    options: ["d = []", "d = ()", "d = {}"],
    answer: "d = {}"
  },
  {
    q: "How do you access the value for key 'name' in a dictionary d?",
    options: ["d.name", "d['name']", "d->name"],
    answer: "d['name']"
  },
  {
    q: "Which method returns all keys in a dictionary?",
    options: [".keys()", ".values()", ".items()"],
    answer: ".keys()"
  },
  {
    q: "What happens when you assign a value to an existing key in a dict?",
    options: ["It raises an error", "The value is updated", "A new key is created alongside"],
    answer: "The value is updated"
  },

  // --- Sets ---
  {
    q: "Which of the following creates a set in Python?",
    options: ["s = [1, 2, 3]", "s = {1, 2, 3}", "s = (1, 2, 3)"],
    answer: "s = {1, 2, 3}"
  },
  {
    q: "What is a key property of sets in Python?",
    options: ["They maintain insertion order", "They allow duplicate values", "They do not allow duplicate values"],
    answer: "They do not allow duplicate values"
  },
  {
    q: "Which method adds an element to a set?",
    options: [".append()", ".insert()", ".add()"],
    answer: ".add()"
  },

  // --- Basic Standard Library ---
  {
    q: "Which function converts an integer to a string?",
    options: ["int()", "str()", "char()"],
    answer: "str()"
  },
  {
    q: "What does the 'random.randint(1, 10)' function return?",
    options: ["A float between 1 and 10", "A random integer between 1 and 10 inclusive", "Always the number 5"],
    answer: "A random integer between 1 and 10 inclusive"
  },
  {
    q: "What does 'math.sqrt(16)' return?",
    options: ["2", "4.0", "8"],
    answer: "4.0"
  },
  {
    q: "Which function returns the absolute value of a number?",
    options: ["abs()", "mod()", "val()"],
    answer: "abs()"
  },
  {
    q: "What does the 'sorted()' function return?",
    options: ["It sorts the list in-place", "A new sorted list", "A sorted dictionary"],
    answer: "A new sorted list"
  },

  // --- Input / Output ---
  {
    q: "Which function is used to take user input in Python 3?",
    options: ["scanf()", "raw_input()", "input()"],
    answer: "input()"
  },
  {
    q: "What does input() always return?",
    options: ["An integer", "A string", "A float"],
    answer: "A string"
  },
  {
    q: "What is the output of: print('Hello', 'World', sep='-')?",
    options: ["Hello World", "Hello-World", "Hello, World"],
    answer: "Hello-World"
  },

  // --- Errors and Exceptions ---
  {
    q: "Which block is used to catch an exception in Python?",
    options: ["catch", "except", "error"],
    answer: "except"
  },
  {
    q: "What error is raised when dividing by zero?",
    options: ["ValueError", "TypeError", "ZeroDivisionError"],
    answer: "ZeroDivisionError"
  },
  {
    q: "Which block always runs, whether or not an exception occurred?",
    options: ["else", "finally", "except"],
    answer: "finally"
  },

  // --- Object-Oriented Programming ---
  {
    q: "Which keyword is used to define a class in Python?",
    options: ["class", "Class", "object"],
    answer: "class"
  },
  {
    q: "What is the constructor method in a Python class called?",
    options: ["__start__", "__new__", "__init__"],
    answer: "__init__"
  },
  {
    q: "What does 'self' refer to in a Python class method?",
    options: ["The class itself", "The current instance of the class", "The parent class"],
    answer: "The current instance of the class"
  }
];
