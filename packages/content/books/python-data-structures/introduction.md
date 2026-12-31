# 1 Introduction

## 1.1 Objectives

- To review the ideas of computer science, programming, and problem-solving.
- To understand abstraction and the role it plays in the problem-solving process.
- To understand and implement the notion of an abstract data type.
- To review the Python programming language.

## 1.2 Getting Started

The way we think about programming has undergone many changes in the years since the first electronic computers required patch cables and switches to convey instructions from human to machine. As is the case with many aspects of society, changes in computing technology provide computer scientists with a growing number of tools and platforms on which to practice their craft. Advances such as faster processors, high-speed networks, and large memory capacities have created a spiral of complexity through which computer scientists must navigate. Throughout all of this rapid evolution, a basic principle of computer science has remained constant: it is concerned with using computers to solve problems.

You have no doubt spent considerable time learning the basics of problem-solving and hopefully feel confident in your ability to take a problem statement and develop a solution. You have also learned that writing computer programs is often hard. The complexity of large problems and the corresponding complexity of the solutions can tend to overshadow the fundamental ideas related to the problem-solving process.

This chapter emphasizes two important areas for the rest of the text. First, we'll review the framework within which computer science and the study of algorithms and data structures must fit. In particular, we'll look at the reasons why we need to study these topics and how understanding these topics helps us to become better problem solvers. Second, we'll review the Python programming language. Although we cannot provide a detailed, exhaustive reference, we will give examples and explanations for the basic constructs and ideas that will occur throughout the remaining chapters.

## 1.3 What Is Computer Science?

Computer science is difficult to define. This is probably due to the unfortunate use of the word *computer* in the name. As you are perhaps aware, computer science is not simply the study of computers. Although computers play an important supporting role as a tool in the discipline, they are just that, tools.

Computer science is the study of problems, problem-solving, and the solutions that come out of the problem-solving process. Given a problem, a computer scientist's goal is to develop an **algorithm**, a step-by-step list of instructions for solving any instance of the problem that might arise. Algorithms are finite processes that if followed will solve the problem. Algorithms are solutions.

Computer science can be thought of as the study of algorithms. However, we must be careful to include the fact that some problems may not have a solution. Although proving this statement is beyond the scope of this text, the fact that some problems cannot be solved is important for those who study computer science. We can fully define computer science, then, by including both types of problems and stating that computer science is the study of solutions to problems as well as the study of problems with no solutions.

It is also very common to include the word **computable** when describing problems and solutions. We say that a problem is computable if an algorithm exists for solving it. An alternative definition for computer science, then, is to say that computer science is the study of problems that are and that are not computable, the study of the existence and the nonexistence of algorithms. In any case, you will note that the word *computer* did not come up at all. Solutions are considered independent from the machine.

Computer science, as it pertains to the problem-solving process itself, is also the study of **abstraction**. Abstraction allows us to view the problem and solution in such a way as to separate the so-called logical and physical perspectives. The basic idea is familiar to us in a common example.

Consider the car that you may have driven to school or work today. As a driver, a user of the vehicle, you have certain interactions that take place in order to use the car for its intended purpose. You get in, insert the key, start the engine, shift, brake, accelerate, and steer in order to drive. From an abstraction point of view, we can say that you are seeing the logical perspective of the car. You are using the functions provided by the vehicle designers for the purpose of transporting you from one location to another. These functions are sometimes also referred to as the **interface**.

On the other hand, the mechanic who must repair your car takes a very different point of view. They not only know how to drive but must know all of the details necessary to carry out all the functions that we take for granted. They need to understand how the engine works, how the transmission shifts gears, how temperature is controlled, and so on. This is known as the physical perspective, the details that take place “under the hood.”

The same thing happens when we use computers. Most people use computers to write documents, send and receive email, surf the web, play music, store images, and play games without any knowledge of the details that take place to allow those types of applications to work. They view computers from a logical or user perspective. Computer scientists, programmers, technology support staff, and system administrators take a very different view of the computer. They must know the details of how operating systems work, how network protocols are configured, and how to code various scripts that control computer functionality. They must be able to control the low-level details that a user simply assumes.

The common point for both of these examples is that the user of the abstraction, sometimes also called the client, does not need to know the details as long as the user is aware of the way the interface works. This interface is the way we as users communicate with the underlying complexities of the implementation.

As another example of abstraction, consider the Python `math` module. Once we import the module, we can perform computations such as

```text
>>> import math
>>> math.sqrt(16)
4.0
```

This is an example of **procedural abstraction**. We do not necessarily know how the square root is being calculated, but we know what the function is called and how to use it. If we perform the import correctly, we can assume that the function will provide us with the correct results. We know that someone implemented a solution to the square root problem, but we only need to know how to use it. This is sometimes referred to as a *black box* view of a process. We simply describe the interface: the name of the function, what is needed (the parameters), and what will be returned. The details are hidden inside (see [Figure 1.3.1](#blackbox)).

![Figure 1: Procedural Abstraction](pictures/introduction/blackbox.png "Figure 1.3.1. Figure 1: Procedural Abstraction")

## 1.4 What Is Programming?

**Programming** is the process of taking an algorithm and encoding it into a notation, a programming language, so that it can be executed by a computer. Although many programming languages and many different types of computers exist, the important first step is the need to have the solution. Without an algorithm there can be no program.

Computer science is not the study of programming. Programming, however, is an important part of what a computer scientist does. Programming is often the way that we create a representation for our solutions. Therefore, this language representation and the process of creating it becomes a fundamental part of the discipline.

Algorithms describe the solution to a problem in terms of the data needed to represent the problem instance and the set of steps necessary to produce the intended result. Programming languages must provide a notational way to represent both the process and the data. To this end, languages provide control constructs and data types.

Control constructs allow algorithmic steps to be represented in a convenient yet unambiguous way. At a minimum, algorithms require constructs that perform sequential processing, selection for decision-making, and iteration for repetitive control. As long as the language provides these basic statements, it can be used for algorithm representation.

All data items in the computer are represented as strings of binary digits. In order to give these strings meaning, we need to have **data types**. Data types provide an interpretation for this binary data so that we can think about the data in terms that make sense with respect to the problem being solved. These low-level, built-in data types (sometimes called the *primitive* data types) provide the building blocks for algorithm development.

For example, most programming languages provide a data type for integers. Strings of binary digits in the computer's memory can be interpreted as integers and given the typical meanings that we commonly associate with integers (e.g. 23, 654, and -19). In addition, a data type also provides a description of the operations that the data items can participate in. With integers, operations such as addition, subtraction, and multiplication are common. We have come to expect that numeric types of data can participate in these arithmetic operations.

The difficulty that often arises for us is the fact that problems and their solutions are very complex. These simple, language-provided constructs and data types, although certainly sufficient to represent complex solutions, are typically at a disadvantage as we work through the problem-solving process. We need ways to control this complexity and assist with the creation of solutions.

## 1.5 Why Study Data Structures and Abstract Data Types?

To manage the complexity of problems and the problem-solving process, computer scientists use abstractions to allow them to focus on the “big picture” without getting lost in the details. By creating models of the problem domain, we are able to utilize a better and more efficient problem-solving process. These models allow us to describe the data that our algorithms will manipulate in a much more consistent way with respect to the problem itself.

Earlier, we referred to procedural abstraction as a process that hides the details of a particular function to allow the user or client to view it at a very high level. We now turn our attention to a similar idea, that of **data abstraction**. An **abstract data type**, sometimes abbreviated **ADT**, is a logical description of how we view the data and the operations that are allowed without regard to how they will be implemented. This means that we are concerned only with what the data is representing and not with how it will eventually be constructed. By providing this level of abstraction, we are creating an **encapsulation** around the data. The idea is that by encapsulating the details of the implementation, we are hiding them from the user's view. This is called **information hiding**.

[Figure 1.5.1](#adt) shows a picture of what an abstract data type is and how it operates. The user interacts with the interface, using the operations that have been specified by the abstract data type. The abstract data type is the shell that the user interacts with. The implementation is hidden one level deeper. The user is not concerned with the details of the implementation.

![Figure 2: Abstract Data Type](pictures/introduction/adt.png "Figure 1.5.1. Figure 2: Abstract Data Type")

The implementation of an abstract data type, often referred to as a **data structure**, will require that we provide a physical view of the data using some collection of programming constructs and primitive data types. As we discussed earlier, the separation of these two perspectives will allow us to define the complex data models for our problems without giving any indication as to the details of how the model will actually be built. This provides an **implementation-independent** view of the data. Since there will usually be many different ways to implement an abstract data type, this implementation independence allows the programmer to switch the details of the implementation without changing the way the user of the data interacts with it. The user can remain focused on the problem-solving process.

## 1.6 Why Study Algorithms?

Computer scientists learn by experience. We learn by seeing others solve problems and by solving problems by ourselves. Being exposed to different problem-solving techniques and seeing how different algorithms are designed helps us to take on the next challenging problem that we are given. By considering a number of different algorithms, we can begin to develop pattern recognition so that the next time a similar problem arises, we are better able to solve it.

Algorithms are often quite different from one another. Consider the example of `sqrt` seen earlier (see Figure 1.1). It is entirely possible that there are many different ways to implement the details to compute the square root function. One algorithm may use many fewer resources than another. One algorithm might take 10 times as long to return the result as the other. We would like to have some way to compare these two solutions. Even though they both work, one is perhaps “better” than the other. We might suggest that one is more efficient or that one simply works faster or uses less memory. As we study algorithms, we can learn analysis techniques that allow us to compare and contrast solutions based solely on their own characteristics, not the characteristics of the program or computer used to implement them.

In the worst-case scenario, we may have a problem that is intractable, meaning that there is no algorithm that can solve the problem in a realistic amount of time. It is important to be able to distinguish between those problems that have solutions, those that do not, and those where solutions exist but require too much time or other resources to work reasonably.

There will often be trade-offs that we will need to identify and decide upon. As computer scientists, in addition to our ability to solve problems, we will also need to know and understand solution evaluation techniques. In the end, there are often many ways to solve a problem. Finding a solution and then deciding whether it is a good one are tasks that we will do over and over again.

## 1.7 Review of Basic Python

In this section, we will review the programming language Python and also provide some more detailed examples of the ideas from the previous section. If you are new to Python or find that you need more information about any of the topics presented, we recommend that you consult a resource such as [“The Python Language Reference”](https://docs.python.org/3/reference/), [“The Python Tutorial”](https://docs.python.org/3/tutorial/), or other documents available at [https://docs.python.org/](https://docs.python.org/). Our goal here is to reacquaint you with the language and also reinforce some of the concepts that will be central to later chapters.

Python is a modern, easy-to-learn, object-oriented programming language. It has a powerful set of built-in data types and easy-to-use control constructs. Since Python is an interpreted language, it is most easily reviewed by simply looking at and describing interactive sessions. You should recall that the interpreter displays the familiar `>>>` prompt and then evaluates the Python construct that you provide. For example,

```text
>>> print("Algorithms and Data Structures")
Algorithms and Data Structures
```

shows the prompt, the `print` function, the result, and the next prompt.

## 1.8 Getting Started with Data

We stated above that Python supports the object-oriented programming paradigm. This means that Python considers data to be the focal point of the problem-solving process. In Python, as well as in any other object-oriented programming language, we define a **class** to be a description of what the data look like (the state) and what the data can do (the behavior). Classes are analogous to abstract data types because a user of a class only sees the state and behavior of a data item. Data items are called **objects** in the object-oriented paradigm. An object is an instance of a class.

### 1.8.1 Built-in Atomic Data Types

We will begin our review by considering the atomic data types. Python has two main built-in numeric classes that implement the integer and floating-point data types. These Python classes are called `int` and `float`. The standard arithmetic operators, +, -, \*, /, and \*\* (exponentiation), can be used with parentheses forcing the order of operations away from normal operator precedence. Other very useful operators are the remainder (modulo) operator (%) and integer division (//). Note that when two integers are divided, the result is a floating point. The integer division operator returns the integer portion of the quotient by truncating any fractional part.

```python
print(2 + 3 * 4)
print((2 + 3) * 4)
print(2 ** 10)
print(6 / 3)
print(7 / 3)
print(7 // 3)
print(7 % 3)
print(3 / 6)
print(3 // 6)
print(3 % 6)
print(2 ** 100)
```

The Boolean data type, implemented as the Python `bool` class, will be quite useful for representing truth values. The possible state values for a Boolean object are `True` and `False` with the standard Boolean operators, `and`, `or`, and `not`.

```text
>>> True
True
>>> False
False
>>> False or True
True
>>> not (False or True)
False
>>> True and True
True
```

Boolean data objects are also used as results for comparison operators such as equality (==) and greater than ($>$). In addition, relational operators and logical operators can be combined together to form complex logical questions. [Table 1.8.1](#181-built-in-atomic-data-types) shows the relational and logical operators with examples shown in the session that follows.

**Table 1.8.1.** Table 1: Relational and Logical Operators

| **Operation Name** | **Operator** | **Explanation** |
| --- | --- | --- |
| less than | $<$ | Less than operator |
| greater than | $>$ | Greater than operator |
| less than or equal | $<=$ | Less than or equal to operator |
| greater than or equal | $>=$ | Greater than or equal to operator |
| equal | $==$ | Equality operator |
| not equal | $!=$ | Not equal operator |
| logical and | $and$ | Both operands True for result to be True |
| logical or | $or$ | One or the other operand is True for the result to be True |
| logical not | $not$ | Negates the truth value, False becomes True, True becomes False |

```python
print(5 == 10)
print(10 > 5)
print((5 >= 1) and (5 <= 10))
print((1 < 5) or (10 < 1))
print(1 < 5 < 10)
```

Identifiers are used in programming languages as names. In Python, identifiers start with a letter or an underscore (\_), are case sensitive, and can be of any length. Remember that it is always a good idea to use names that convey meaning so that your program code is easier to read and understand.

A Python variable is created when a name is used for the first time on the left-hand side of an assignment statement. Assignment statements provide a way to associate a name with a value. The variable will hold a reference to a piece of data but not the data itself. Consider the following session:

```text
>>> the_sum = 0
>>> the_sum
0
>>> the_sum = the_sum + 1
>>> the_sum
1
>>> the_sum = True
>>> the_sum
True
```

The assignment statement `the_sum = 0` creates a variable called `the_sum` and lets it hold the reference to the data object `0` (see [Figure 1.8.2](#assignment1)). In general, the right-hand side of the assignment statement is evaluated and a reference to the resulting data object is assigned to the name on the left-hand side. At this point in our example, the type of the variable is integer as that is the type of the data currently being referred to by `the_sum`. If the type of the data changes (see [Figure 1.8.3](#assignment2)), as shown above with the Boolean value `True`, so does the type of the variable (`the_sum` is now of the type Boolean). The assignment statement changes the reference being held by the variable. This is a dynamic characteristic of Python. The same variable can refer to many different types of data.

![Figure 3: Variables Hold References to Data Objects](pictures/introduction/assignment1.png "Figure 1.8.2. Figure 3: Variables Hold References to Data Objects")

![Figure 4: Assignment Changes the Reference](pictures/introduction/assignment2.png "Figure 1.8.3. Figure 4: Assignment Changes the Reference")

### 1.8.2 Built-in Collection Data Types

In addition to the numeric and Boolean classes, Python has a number of very powerful built-in collection classes. Lists, strings, and tuples are ordered collections that are very similar in general structure but have specific differences that must be understood for them to be used properly. Sets and dictionaries are unordered collections.

A **list** is an ordered collection of zero or more references to Python data objects. Lists are written as comma-delimited values enclosed in square brackets. The empty list is simply `[ ]`. Lists are heterogeneous, meaning that the data objects need not all be from the same class and the collection can be assigned to a variable as below. The following fragment shows a variety of Python data objects in a list.

```text
>>> [1, 3, True, 6.5]
[1, 3, True, 6.5]
>>> my_list = [1, 3, True, 6.5]
>>> my_list
[1, 3, True, 6.5]
```

Note that when Python evaluates a list, the list itself is returned. However, in order to remember the list for later processing, its reference needs to be assigned to a variable.

Since lists are considered to be sequentially ordered, they support a number of operations that can be applied to any Python sequence. [Table 1.8.4](#182-built-in-collection-data-types) reviews these operations and the following session gives examples of their use.

**Table 1.8.4.** Table 2: Operations on Any Sequence in Python

| **Operation Name** | **Operator** | **Explanation** |
| --- | --- | --- |
| indexing | \[ \] | Access an element of a sequence |
| concatenation | \+ | Combine sequences together |
| repetition | \* | Concatenate a repeated number of times |
| membership | in | Ask whether an item is in a sequence |
| length | len | Ask the number of items in the sequence |
| slicing | \[ : \] | Extract a part of a sequence |

Note that the indices for lists (sequences) start counting with 0. The slice operation my\_list\[1:3\] returns a list of items starting with the item indexed by 1 up to, but not including, the item indexed by 3.

Sometimes you will want to initialize a list. This can quickly be accomplished by using repetition. For example,

```text
>>> my_list = [0] * 6
>>> my_list
[0, 0, 0, 0, 0, 0]
```

One very important aside relating to the repetition operator is that the result is a repetition of references to the data objects in the sequence. This can best be seen by considering the following session:

```python
my_list = [1, 2, 3, 4]
big_list = [my_list] * 3
print(big_list)
my_list[2] = 45
print(big_list)
```

The variable `big_list` holds a collection of three references to the original list called `my_list`. Note that a change to one element of `my_list` shows up in all three occurrences in `big_list`.

Lists support a number of methods that will be used to build data structures. [Table 1.8.5](#182-built-in-collection-data-types) provides a summary. Examples of their use follow.

**Table 1.8.5.** Table 3: Methods Provided by Lists in Python

| **Method Name** | **Use** | **Explanation** |
| --- | --- | --- |
| `append` | `a_list.append(item)` | Adds a new item to the end of a list |
| `insert` | `a_list.insert(i,item)` | Inserts an item at the ith position in a list |
| `pop` | `a_list.pop()` | Removes and returns the last item in a list |
| `pop` | `a_list.pop(i)` | Removes and returns the ith item in a list |
| `sort` | `a_list.sort()` | Sorts a list in place |
| `reverse` | `a_list.reverse()` | Modifies a list to be in reverse order |
| `del` | `del a_list[i]` | Deletes the item in the ith position |
| `index` | `a_list.index(item)` | Returns the index of the first occurrence of `item` |
| `count` | `a_list.count(item)` | Returns the number of occurrences of `item` |
| `remove` | `a_list.remove(item)` | Removes the first occurrence of `item` |

```python
my_list = [1024, 3, True, 6.5]
my_list.append(False)
print(my_list)
my_list.insert(2,4.5)
print(my_list)
print(my_list.pop())
print(my_list)
print(my_list.pop(1))
print(my_list)
my_list.pop(2)
print(my_list)
my_list.sort()
print(my_list)
my_list.reverse()
print(my_list)
print(my_list.count(6.5))
print(my_list.index(4.5))
my_list.remove(6.5)
print(my_list)
del my_list[0]
print(my_list)
```

You can see that some of the methods, such as `pop`, return a value and also modify the list. Others, such as `reverse`, simply modify the list with no return value. `pop` will default to the end of the list but can also remove and return a specific item. The index range starting from 0 is again used for these methods. You should also notice the familiar “dot” notation for asking an object to invoke a method. `my_list.append(False)` can be read as “ask the object `my_list` to perform its `append` method and send it the value `False`.” Even simple data objects such as integers can invoke methods in this way.

```text
>>> (54).__add__(21)
75
```

In this fragment we are asking the integer object `54` to execute its `add` method (called `__add__` in Python) and passing it `21` as the value to add. The result is the sum, `75`. Of course, we usually write this as `54+21`. We will say much more about these methods later in this section.

One common Python function that is often discussed in conjunction with lists is the `range` function. `range` produces a range object that represents a sequence of values. By using the `list` function, it is possible to see the value of the range object as a list. This is illustrated below.

```text
>>> range(10)
range(0, 10)
>>> list(range(10))
[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
>>> range(5, 10)
range(5, 10)
>>> list(range(5, 10))
[5, 6, 7, 8, 9]
>>> list(range(5, 10, 2))
[5, 7, 9]
>>> list(range(10, 1, -1))
[10, 9, 8, 7, 6, 5, 4, 3, 2]
```

The range object represents a sequence of integers. By default, it will start with 0. If you provide more parameters, it will start and end at particular points and can even skip items. In our first example, `range(10)`, the sequence starts with 0 and goes up to but does not include 10. In our second example, `range(5, 10)` starts at 5 and goes up to but does not include 10. `range(5, 10, 2)` performs similarly but skips by twos (again, 10 is not included).

**Strings** are sequential collections of zero or more letters, numbers, and other symbols. We call these letters, numbers, and other symbols *characters*. Literal string values are differentiated from identifiers by using quotation marks (either single or double).

```text
>>> "David"
'David'
>>> my_name = "David"
>>> my_name[3]
'i'
>>> my_name * 2
'DavidDavid'
>>> len(my_name)
5
```

Since strings are sequences, all of the sequence operations described above work as you would expect. In addition, strings have a number of methods, some of which are shown in [Table 1.8.6](#182-built-in-collection-data-types).

**Table 1.8.6.** Table 4: Methods Provided by Strings in Python

| **Method Name** | **Use** | **Explanation** |
| --- | --- | --- |
| `center` | `a_string.center(w)` | Returns a string centered in a field of size `w` |
| `count` | `a_string.count(item)` | Returns the number of occurrences of `item` in the string |
| `ljust` | `a_string.ljust(w)` | Returns a string left-justified in a field of size `w` |
| `lower` | `a_string.lower()` | Returns a string in all lowercase |
| `rjust` | `a_string.rjust(w)` | Returns a string right-justified in a field of size `w` |
| `find` | `a_string.find(item)` | Returns the index of the first occurrence of `item` |
| `split` | `a_string.split(s_char)` | Splits a string into substrings at `s_char` |

Of these, `split` will be very useful for processing data. `split` will take a string and return a list of strings using the split character as a division point. In the example below, “v” is the division point. If no division is specified, the split method looks for whitespace characters such as tab, newline, and space.

```text
>>> my_name
'David'
>>> my_name.upper()
'DAVID'
>>> my_name.center(10)
'  David   '
>>> my_name.find("v")
2
>>> my_name.split("v")
['Da', 'id']
```

A major difference between lists and strings is that lists can be modified while strings cannot. This is referred to as **mutability**. Lists are mutable; strings are immutable. For example, you can change an item in a list by using indexing and assignment. With a string that change is not allowed, as shown below.

```text
>>> my_list
[1, 3, True, 6.5]
>>> my_list[0] = 2 ** 10
>>> my_list
[1024, 3, True, 6.5]
>>>
>>> my_name
'David'
>>> my_name[0] = "X"
Traceback (most recent call last):
File "<stdin>", line 1, in <module>
TypeError: 'str' object does not support item assignment
```

**Tuples** are very similar to lists in that they are heterogeneous sequences of data. The difference is that a tuple is immutable, like a string. A tuple cannot be changed. Tuples are written as comma-delimited values enclosed in parentheses. As sequences, they can use any operation described above. For example,

```text
>>> my_tuple = (2, True, 4.96)
>>> my_tuple
(2, True, 4.96)
>>> len(my_tuple)
3
>>> my_tuple[0]
2
>>> my_tuple * 3
(2, True, 4.96, 2, True, 4.96, 2, True, 4.96)
>>> my_tuple[0:2]
(2, True)
```

However, if you try to change an item in a tuple, you will get an error. Note that the error message provides the location and reason for the problem.

```text
>>> my_tuple[1] = False
Traceback (most recent call last):
File "<stdin>", line 1, in <module>
TypeError: 'tuple' object does not support item assignment
```

A **set** is an unordered collection of zero or more immutable Python data objects. Sets do not allow duplicates and are written as comma-delimited values enclosed in curly braces. The empty set is represented by `set()`. Sets are heterogeneous, and the collection can be assigned to a variable as below.

```text
>>> {3, 6, "cat", 4.5, False}
{False, 3, 4.5, 6, 'cat'}
>>> my_set = {3, 6, "cat", 4.5, False}
>>> my_set
{False, 3, 4.5, 6, 'cat'}
```

Even though sets are not considered to be sequential, they do support a few of the familiar operations presented earlier. [Table 1.8.7](#182-built-in-collection-data-types) reviews these operations and the following session gives examples of their use.

**Table 1.8.7.** Table 5: Operations on a Set in Python

| **Operation Name** | **Operator** | **Explanation** |
| --- | --- | --- |
| membership | `in` | Set membership |
| length | `len` | Returns the cardinality of the set |
| `\|` | `a_set \| other_set` | Returns a new set with all elements from both sets |
| `&` | `a_set & other_set` | Returns a new set with only those elements common to both sets |
| `-` | `a_set - other_set` | Returns a new set with all items from the first set not in the second |
| `<=` | `a_set <= other_set` | Asks whether all elements of the first set are in the second |

```text
>>> my_set
{False, 3, 4.5, 6, 'cat'}
>>> len(my_set)
5
>>> False in my_set
True
>>> "dog" in my_set
False
```

Sets support a number of methods that should be familiar to those who have worked with them in a mathematics setting. [Table 1.8.8](#182-built-in-collection-data-types) provides a summary. Examples of their use follow. Note that `union`, `intersection`, `issubset`, and `difference` all have operators that can be used as well.

**Table 1.8.8.** Table 6: Methods Provided by Sets in Python

| **Method Name** | **Use** | **Explanation** |
| --- | --- | --- |
| `union` | `a_set.union(other_set)` | Returns a new set with all elements from both sets |
| `intersection` | `a_set.intersection(other_set)` | Returns a new set with only those elements common to both sets |
| `difference` | `a_set.difference(other_set)` | Returns a new set with all items from the first set not in the second |
| `issubset` | `a_set.issubset(othe_rset)` | Asks whether all elements of one set are in the other |
| `add` | `a_set.add(item)` | Adds item to the set |
| `remove` | `a_set.remove(item)` | Removes item from the set |
| `pop` | `a_set.pop()` | Removes an arbitrary element from the set |
| `clear` | `a_set.clear()` | Removes all elements from the set |

```text
>>> my_set
{False, 3, 4.5, 6, 'cat'}
>>> your_set = {99, 3, 100}
>>> my_set.union(your_set)
{False, 3, 4.5, 'cat', 6, 99, 100}
>>> my_set | your_set
{False, 3, 4.5, 'cat', 6, 99, 100}
>>> my_set.intersection(your_set)
{3}
>>> my_set & your_set
{3}
>>> my_set.difference(your_set)
{False, 'cat', 4.5, 6}
>>> my_set - your_set
{False, 'cat', 4.5, 6}
>>> {3, 100}.issubset(your_set)
True
>>> {3, 100} <= your_set
True
>>> my_set.add("house")
>>> my_set
{False, 'house', 3, 4.5, 6, 'cat'}
>>> my_set.remove(4.5)
>>> my_set
{False, 'house', 3, 6, 'cat'}
>>> my_set.pop()
False
>>> my_set
{'house', 3, 6, 'cat'}
>>> my_set.clear()
>>> my_set
set()
```

Our final Python collection is an unordered structure called a **dictionary**. Dictionaries are collections of associated pairs of items where each pair consists of a key and a value. This key-value pair is typically written as key:value. Dictionaries are written as comma-delimited key:value pairs enclosed in curly braces. For example,

```text
>>> capitals = {"Iowa": "Des Moines", "Wisconsin": "Madison"}
>>> capitals
{'Iowa': 'Des Moines', 'Wisconsin': 'Madison'}
```

We can manipulate a dictionary by accessing a value via its key or by adding another key-value pair. The syntax for access looks much like a sequence access except that instead of using the index of the item, we use the key value. To add a new value is similar.

```python
capitals = {"Iowa": "Des Moines", "Wisconsin": "Madison"}
print(capitals["Iowa"])
capitals["Utah"] = "Salt Lake City"
print(capitals)
capitals["California"] = "Sacramento"
print(len(capitals))
for k in capitals:
    print(capitals[k],"is the capital of", k)
```

It is important to note that prior to Python 3.6 dictionaries were maintained in no particular order with respect to the keys. The first pair added (`"Utah":` `"Salt Lake City"`) would be placed first in the dictionary and the second pair added (`"California":` `"Sacramento"`) would be placed last. The placement of a key is dependent on the idea of *hashing*, which will be explained in more detail in Chapter 5. Dictionaries do maintain the order since Python 3.6, so in the example above the pairs appear in the dictionary in the order they were added. We also show the length function performing the same role as with other collections.

Dictionaries have both methods and operators. [Table 1.8.9](#182-built-in-collection-data-types) and [Table 1.8.10](#182-built-in-collection-data-types) describe them, and the session shows them in action. The `keys`, `values`, and `items` methods all return objects that contain the values of interest. You can use the `list` function to convert them to lists. You will also see that there are two variations on the `get` method. If the key is not present in the dictionary, `get` will return `None`. However, a second, optional parameter can specify a return value instead.

**Table 1.8.9.** Table 7: Operators Provided by Dictionaries in Python

| **Operator** | **Use** | **Explanation** |
| --- | --- | --- |
| `[]` | `a_dict[k]` | Returns the value associated with `k`, otherwise its an error |
| `in` | `key in a_dict` | Returns `True` if key is in the dictionary, `False` otherwise |
| `del` | del `a_dict[key]` | Removes the entry from the dictionary |

**Table 1.8.10.** Table 8: Methods Provided by Dictionaries in Python

| **Method Name** | **Use** | **Explanation** |
| --- | --- | --- |
| `keys` | `a_dict.keys()` | Returns the keys of the dictionary in a dict\_keys object |
| `values` | `a_dict.values()` | Returns the values of the dictionary in a dict\_values object |
| `items` | `a_dict.items()` | Returns the key-value pairs in a dict\_items object |
| `get` | `a_dict.get(k)` | Returns the value associated with `k`, `None` otherwise |
| `get` | `a_dict.get(k, alt)` | Returns the value associated with `k`, `alt` otherwise |

```text
>>> phone_ext={"david": 1410, "brad": 1137, "roman": 1171}
>>> phone_ext
{'david': 1410, 'brad': 1137, 'roman': 1171}
>>> phone_ext.keys()
dict_keys(['david', 'brad', 'roman'])
>>> list(phone_ext.keys())
['david', 'brad', 'roman']
>>> phone_ext.values()
dict_values([1410, 1137, 1171])
>>> list(phone_ext.values())
[1410, 1137, 1171]
>>> phone_ext.items()
dict_items([('david', 1410), ('brad', 1137), ('roman', 1171)])
>>> list(phone_ext.items())
[('david', 1410), ('brad', 1137), ('roman', 1171)]
>>> phone_ext.get("kent")
>>> phone_ext.get("kent", "NO ENTRY")
'NO ENTRY'
```

## 1.9 Input and Output

We often have a need to interact with users, either to get data or to provide some sort of result. Most programs today use a dialog box as a way of asking the user to provide some type of input. While Python does have a way to create dialog boxes, there is a much simpler function that we can use. Python provides us with a function that allows us to ask a user to enter some data and returns a reference to the data in the form of a string. The function is called `input`.

Python's function `input` takes a single parameter that is a string. This string is often called the **prompt** because it contains some helpful text prompting the user to enter something. For example, you might call input as follows:

```text
a_name = input("Please enter your name: ")
```

Now whatever the user types after the prompt will be stored in the `a_name` variable. Using the `input` function, we can easily write instructions that will prompt the user to enter data and then incorporate that data into further processing. For example, in the following two statements, the first asks the user for their name and the second prints the result of some simple processing based on the string that is provided.

```python
a_name = input("Please enter your name: ")
print("Your name in all capitals is", a_name.upper(),
      "and has length", len(a_name))
```

It is important to note that the value returned from the `input` function will be a string representing the exact characters that were entered after the prompt. If you want this string interpreted as another type, you must provide the type conversion explicitly. In the statements below, the string that is entered by the user is converted to a float so that it can be used in further arithmetic processing.

```text
>>> s_radius = input("Please enter the radius of the circle ")
Please enter the radius of the circle 10
>>> s_radius
'10'
>>> radius = float(s_radius)
>>> radius
10.0
>>> diameter = 2 * radius
>>> diameter
20.0
```

### 1.9.1 String Formatting

We have already seen that the `print` function provides a very simple way to output values from a Python program. `print` takes zero or more parameters and displays them using a single blank as the default separator. It is possible to change the separator character by setting the `sep` argument. In addition, each print ends with a newline character by default. This behavior can be changed by setting the `end` argument. These variations are shown in the following session:

```text
>>> print("Hello")
Hello
>>> print("Hello", "World")
Hello World
>>> print("Hello", "World", sep="***")
Hello***World
>>> print("Hello", "World", end="***")
Hello World***>>>
```

It is often useful to have more control over the look of your output. Fortunately, Python provides us with an alternative called **formatted strings**. A formatted string is a template in which words or spaces that will remain constant are combined with placeholders for variables that will be inserted into the string. For example, the statement

```text
>>> print(a_name, "is", age, "years old.")
```

contains the words `is` and `years old`, but the name and the age will change depending on the variable values at the time of execution. Using a formatted string, we write the previous statement as

```text
>>> print("%s is %d years old." % (a_name, age))
```

This simple example illustrates a new string expression. The `%` operator is a string operator called the **format operator**. The left side of the expression holds the template or format string, and the right side holds a collection of values that will be substituted into the format string. Note that the number of values in the collection on the right side corresponds with the number of `%` characters in the format string. Values are taken (in order, left to right) from the collection and inserted into the format string.

Let's look at both sides of this formatting expression in more detail. The format string may contain one or more conversion specifications. A conversion character tells the format operator what type of value is going to be inserted into that position in the string. In the example above, the `%s` specifies a string, while the `%d` specifies an integer. Other possible type specifications include `i`, `u`, `f`, `e`, `g`, `c`, or `%`. [Table 1.9.1](#191-string-formatting) summarizes all of the various type specifications.

**Table 1.9.1.** Table 9: String Formatting Conversion Characters

| **Character** | **Output Format** |
| --- | --- |
| `d`, `i` | Integer |
| `u` | Unsigned integer |
| `f` | Floating point as m.ddddd |
| `e` | Floating point as m.ddddde+/-xx |
| `E` | Floating point as m.dddddE+/-xx |
| `g` | Use `%e` for exponents less than $-4$ or greater than $+5$, otherwise use `%f` |
| `c` | Single character |
| `s` | String, or any Python data object that can be converted to a string by using the `str` function |
| `%` | Insert a literal `%` character |

In addition to the format character, you can also include a format modifier between the `%` and the format character. Format modifiers may be used to left-justify or right-justify the value with a specified field width. Modifiers can also be used to specify the field width along with a number of digits after the decimal point. [Table 1.9.2](#191-string-formatting) explains these format modifiers.

**Table 1.9.2.** Table 10: Additional formatting options

| **Modifier** | **Example** | **Description** |
| --- | --- | --- |
| number | `%20d` | Put the value in a field width of 20 |
| `-` | `%-20d` | Put the value in a field 20 characters wide, left-justified |
| `+` | `%+20d` | Put the value in a field 20 characters wide, right-justified |
| `0` | `%020d` | Put the value in a field 20 characters wide, fill in with leading zeros |
| `.` | `%20.2f` | Put the value in a field 20 characters wide with 2 characters to the right of the decimal point |
| `(name)` | `%(name)d` | Get the value from the supplied dictionary using `name` as the key |

As mentioned, the right side of the format operator is a collection of values that will be inserted into the format string. The collection will be either a tuple or a dictionary. If the collection is a tuple, the values are inserted in order of position. That is, the first element in the tuple corresponds to the first format character in the format string. If the collection is a dictionary, the values are inserted according to their keys. In this case all format characters must use the `(name)` modifier to specify the name of the key.

```text
>>> price = 24
>>> item = "banana"
>>> print("The %s costs %d cents" % (item, price))
The banana costs 24 cents
>>> print("The %+10s costs %5.2f cents" % (item, price))
The     banana costs 24.00 cents
>>> print("The %+10s costs %10.2f cents" % (item, price))
The     banana costs      24.00 cents
>>> itemdict = {"item": "banana", "cost": 24}
>>> print("The %(item)s costs %(cost)7.1f cents" % itemdict)
The banana costs    24.0 cents
```

In addition to format strings that use format characters and format modifiers, Python strings also include a `format` method that can be used in conjunction with a new `Formatter` class to implement complex string formatting. More about these features can be found in the Python library reference manual.

```text
>>> print("The {} costs {} cents".format(item, price))
The banana costs 24 cents
>>> print("The {:s} costs {:d} cents".format(item, price))
The banana costs 24 cents
```

Python 3.6 introduced **f-strings**, a way to use proper variable names instead of placeholders. Formatting conversion symbols can still be used inside an f-string, but the alignment symbols are different from those used with placeholders (see [Table 1.9.3](#191-string-formatting)). We are going to use this formatting method for the rest of the text.

**Table 1.9.3.** Table 11: f-string Formatting Options

| **Modifier** | **Example** | **Description** |
| --- | --- | --- |
| number | `:20d` | Put the value in a field width of 20 |
| `<` | `:<20d` | Put the value in a field 20 characters wide, left-aligned |
| `>` | `:>20d` | Put the value in a field 20 characters wide, right-aligned |
| `^` | `:^20d` | Put the value in a field 20 characters wide, center-aligned |
| `0` | `:020d` | Put the value in a field 20 characters wide, fill in with leading zeros. |
| `.` | `:20.2f` | Put the value in a field 20 characters wide with 2 characters to the right of the decimal point. |

```text
>>> print(f"The {item:10} costs {price:10.2f} cents")
The banana     costs      24.00 cents
>>> print(f"The {item:<10} costs {price:<10.2f} cents")
The banana     costs 24.00      cents
>>> print(f"The {item:^10} costs {price:^10.2f} cents")
The   banana   costs   24.00    cents
>>> print(f"The {item:>10} costs {price:>10.2f} cents")
The     banana costs      24.00 cents
>>> print(f"The {item:>10} costs {price:>010.2f} cents")
The     banana costs 0000024.00 cents
>>> itemdict = {"item": "banana", "price": 24}
>>> print(f"Item:{itemdict['item']:.>10}\n" +
... f"Price:{'$':.>4}{itemdict['price']:5.2f}")
Item:....banana
Price:...$24.00
```

More about these features can be found in the Python library reference manual.

## 1.10 Control Structures

As we noted earlier, algorithms require two important control structures: iteration and selection. Both of these are supported by Python in various forms. The programmer can choose the statement that is most useful for the given circumstance.

For iteration, Python provides a standard `while` statement and a very powerful `for` statement. The while statement repeats a body of code as long as a condition evaluates to `True`. For example,

```text
>>> counter = 1
>>> while counter <= 5:
...     print("Hello, world")
...     counter = counter + 1
...
Hello, world
Hello, world
Hello, world
Hello, world
Hello, world
```

prints out the phrase `Hello, world` five times. The condition on the `while` statement is evaluated at the start of each repetition. If the condition evaluates to `True`, the body of the statement will execute. It is easy to see the structure of a Python `while` statement due to the mandatory indentation pattern that the language enforces.

The `while` statement is a very general-purpose iterative structure that we will use in a number of different algorithms. In many cases, a compound condition will control the iteration. A fragment such as

```text
while counter <= 10 and not done:
...
```

would cause the body of the statement to be executed only in the case where both parts of the condition are satisfied. The value of the variable `counter` would need to be less than or equal to 10, and the value of the variable `done` would need to be `False` (`not False` is `True`) so that `True and True` results in `True`.

Even though this type of construct is very useful in a wide variety of situations, another iterative structure, the `for` statement, can be used in conjunction with many of the Python collections. The `for` statement can be used to iterate over the members of a collection, so long as the collection is a sequence. So, for example,

```text
>>> for item in [1, 3, 6, 2, 5]:
...    print(item)
...
1
3
6
2
5
```

assigns the variable `item` to be each successive value in the list \[1, 3, 6, 2, 5\]. The body of the iteration is then executed. This works for any collection that is a sequence (lists, tuples, and strings).

A common use of the `for` statement is to implement definite iteration over a range of values. The statement

```text
>>> for item in range(5):
...    print(item ** 2)
...
0
1
4
9
16
```

will perform the `print` function five times. The `range` function will return a range object representing the sequence 0, 1, 2, 3, 4 and each value will be assigned to the variable `item`. This value is then squared and printed.

Another useful version of this iteration structure is used to process each character of a string. The following code fragment iterates over a list of strings and for each string processes each character by appending it to a list. The result is a list of all the letters in all of the words.

```python
word_list = ["cat", "dog", "rabbit"]
letter_list = [ ]
for a_word in word_list:
    for a_letter in a_word:
        letter_list.append(a_letter)
print(letter_list)
```

Selection statements allow programmers to ask questions and then, based on the result, perform different actions. Most programming languages provide two versions of this useful construct: the `if...else` and the `if`. A simple example of a binary selection uses the `if...else` statement.

```text
>>> import math
>>> n = 16
>>> if n < 0:
...   print("Sorry, value is negative")
... else:
...   print(math.sqrt(n))
...
4.0
```

In this example, the object referred to by `n` is checked to see if it is less than zero. If it is, a message is printed stating that it is negative. If it is not, the statement performs the `else` clause and computes the square root.

Selection constructs, as with any control construct, can be nested so that the result of one question helps decide whether to ask the next. For example, assume that `score` is a variable holding a reference to a score for a computer science test.

```text
>>> if score >= 90:
...     print("A")
... else:
...     if score >= 80:
...         print("B")
...     else:
...         if score >= 70:
...             print("C")
...         else:
...             if score >= 60:
...                 print("D")
...             else:
...                 print("F")
```

This fragment will classify a value called `score` by printing the letter grade earned. If the score is greater than or equal to 90, the statement will print `A`. If it is not (`else`), the next question is asked. If the score is greater than or equal to 80, then it must be between 80 and 89 since the answer to the first question was false. In this case print `B` is printed. You can see that the Python indentation pattern helps to make sense of the association between `if` and `else` without requiring any additional syntactic elements.

An alternative syntax for this type of nested selection uses the `elif` keyword. The `else` and the next `if` are combined so as to eliminate the need for additional nesting levels. Note that the final `else` is still necessary to provide the default case if all other conditions fail.

```text
>>> if score >= 90:
...     print("A")
... elif score >= 80:
...     print("B")
... elif score >= 70:
...     print("C")
... elif score >= 60:
...     print("D")
... else:
...     print("F")
```

Python also has a single-way selection construct, the `if` statement. With this statement, if the condition is true, an action is performed. In the case where the condition is false, processing simply continues on to the next statement after the `if`. For example, the following fragment will first check to see if the value of a variable `n` is negative. If it is, then it is modified by the absolute value function. Regardless, the next action is to compute the square root.

```text
if n < 0:
   n = abs(n)
print(math.sqrt(n))
```

### Self Check

Test your understanding of what we have covered so far by trying the following exercise. Modify the code from Activecode 8 so that the final list only contains a single copy of each letter.

```python
# the answer is: ['c', 'a', 't', 'd', 'o', 'g', 'r', 'b', 'i']
```

[Video on YouTube](https://www.youtube.com/watch?v=vJ_KDaJZ4f4)

Returning to lists, there is an alternative method for creating a list that uses iteration and selection constructs known as a **list comprehension**. A list comprehension allows you to easily create a list based on some processing or selection criteria. For example, if we would like to create a list of the first 10 perfect squares, we could use a `for` statement:

```text
>>> sq_list = []
>>> for x in range(1, 11):
...     sq_list.append(x * x)
...
>>> sq_list
[1, 4, 9, 16, 25, 36, 49, 64, 81, 100]
```

Using a list comprehension, we can do this in one step as

```text
>>> sq_list=[x * x for x in range(1, 11)]
>>> sq_list
[1, 4, 9, 16, 25, 36, 49, 64, 81, 100]
```

The variable `x` takes on the values 1 through 10 as specified by the `for` construct. The value of `x * x` is then computed and added to the list that is being constructed.

The general syntax for a list comprehension also allows a selection criteria to be added so that only certain items get added. For example,

```text
>>> sq_list=[x * x for x in range(1,11) if x % 2 != 0]
>>> sq_list
[1, 9, 25, 49, 81]
```

This list comprehension constructs a list that contains the squares of only the odd numbers in the range from 1 to 10. Any sequence that supports iteration can be used within a list comprehension to construct a new list.

```text
>>>[ch.upper() for ch in 'comprehension' if ch not in 'aeiou']
['C', 'M', 'P', 'R', 'H', 'N', 'S', 'N']
```

### Self Check

Test your understanding of list comprehensions by redoing Activecode 1 using list comprehensions. For an extra challenge, see if you can figure out how to remove the duplicates.

```python
# the answer is: ['c', 'a', 't', 'd', 'o', 'g', 'r', 'a', 'b', 'b', 'i', 't']
```

[Video on YouTube](https://www.youtube.com/watch?v=pcrcYy9UlVM)

## 1.11 Exception Handling

There are two types of errors that typically occur when writing programs. The first, known as a *syntax error*, simply means that the programmer has made a mistake in the structure of a statement or expression. For example, it is incorrect to write a for statement and forget the colon.

```text
>>> for i in range(10)
File "<stdin>", line 1
    for i in range(10)
                    ^
SyntaxError: invalid syntax
```

In this case, the Python interpreter has found that it cannot complete the processing of this instruction since it does not conform to the rules of the language. Syntax errors are usually more frequent when you are first learning a language.

The other type of error, known as a *logic error*, denotes a situation where the program executes but gives the wrong result. This can be due to an error in the underlying algorithm or an error in your translation of that algorithm. In some cases, logic errors lead to very bad situations such as trying to divide by zero or trying to access an item in a list where the index of the item is outside the bounds of the list. In this case, the logic error leads to a runtime error that causes the program to terminate. These types of runtime errors are typically called **exceptions**.

Most of the time, beginning programmers simply think of exceptions as fatal runtime errors that cause the end of execution. However, most programming languages provide a way to deal with these errors that will allow the programmer to have some type of intervention if they so choose. In addition, programmers can create their own exceptions if they detect a situation in the program execution that warrants it.

When an exception occurs, we say that it has been *raised*. You can *handle* the exception that has been raised by using a `try` statement. For example, consider the following session that asks the user for an integer and then calls the square root function from the math library. If the user enters a value that is greater than or equal to 0, the print will show the square root. However, if the user enters a negative value, the square root function will report a `ValueError` exception.

```text
>>> import math
>>> a_number = int(input("Please enter an integer "))
Please enter an integer -23
>>> print(math.sqrt(a_number))
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
ValueError: expected a nonnegative input, got -23.0
```

We can handle this exception by calling the `print` function from within a `try` block. A corresponding `except` block “catches” the exception and prints a message back to the user in the event that an exception occurs. For example:

```text
>>> try:
...   print(math.sqrt(a_number))
... except:
...   print("Bad value for the square root function")
...   print("Using the absolute value instead")
...   print(math.sqrt(abs(a_number)))
...
Bad value for the square root function
Using the absolute value instead
4.795831523312719
```

will catch the fact that an exception is raised by `sqrt` and will instead print the messages back to the user and use the absolute value to be sure that we are taking the square root of a non-negative number. This means that the program will not terminate but instead will continue on to the next statements.

It is also possible for a programmer to cause a runtime exception by using the `raise` statement. For example, instead of calling the square root function with a negative number, we could have checked the value first and then raised our own exception. The code fragment below shows the result of creating a new `RuntimeError` exception. Note that the program would still terminate, but now the exception that caused the termination is something explicitly created by the programmer.

```text
>>> if a_number < 0:
...   raise RuntimeError("You can't use a negative number")
... else:
...   print(math.sqrt(a_number))
...
Traceback (most recent call last):
  File "<stdin>", line 2, in <module>
RuntimeError: You can't use a negative number
```

There are many kinds of exceptions that can be raised in addition to the `RuntimeError` shown above. See the Python reference manual for a list of all the available exception types and for how to create your own.

## 1.12 Defining Functions

The earlier example of procedural abstraction called upon a Python function called `sqrt` from the math module to compute the square root. In general, we can hide the details of any computation by defining a function. A function definition requires a name, a group of parameters, and a body. It may also explicitly return a value. For example, the simple function defined below returns the square of the value you pass into it.

```text
>>> def square(n):
...    return n ** 2
...
>>> square(3)
9
>>> square(square(3))
81
```

The syntax for this function definition includes the name, `square`, and a parenthesized list of formal parameters. For this function, `n` is the only formal parameter, which suggests that `square` needs only one piece of data to do its work. The details, hidden “inside the box,” simply compute the result of `n**2` and return it. We can invoke or call the `square` function by asking the Python environment to evaluate it, passing an actual parameter value, in this case, `3`. Note that the call to `square` returns an integer that can in turn be passed to another invocation.

We could implement our own square root function by using a well-known technique called Newton's method or the Newton–Raphson method, named after Isaac Newton and Joseph Raphson. The Newton–Raphson method for approximating square roots performs an iterative computation that converges on the correct value. The equation $newguess = \frac {1}{2} * (oldguess + \frac {n}{oldguess})$ takes a value $n$ and repeatedly guesses the square root by making each $newguess$ the $oldguess$ in the subsequent iteration. The initial guess used here is $\frac {n}{2}$. [Listing 1.12.1](#112-defining-functions) shows a function definition that accepts a value $n$ and returns the square root of $n$ after making 20 guesses. Again, the details of the Newton–Raphson method are hidden inside the function definition and the user does not have to know anything about the implementation to use the function for its intended purpose. [Listing 1.12.1](#112-defining-functions) also shows the use of the `#` character as a comment marker. Any characters that follow the `#` on a line are ignored.

```python title="Listing 1.12.1."
def square_root(n):
    root = n / 2  # initial guess will be 1/2 of n
    for k in range(20):
        root = (1 / 2) * (root + (n / root))

    return root

print(square_root(9))
print(square_root(4563))
```

### Self Check

Here's a self check that really covers everything so far. You may have heard of the infinite monkey theorem? The theorem states that a monkey hitting keys at random on a typewriter keyboard for an infinite amount of time will almost surely type a given text, such as the complete works of William Shakespeare. Well, suppose we replace a monkey with a Python function. How long do you think it would take for a Python function to generate just one sentence of Shakespeare? The sentence we'll shoot for is: “methinks it is like a weasel”

You're not going to want to run this one in the browser, so fire up your favorite Python IDE. The way we'll simulate this is to write a function that generates a string that is 28 characters long by choosing random letters from the 26 letters in the alphabet plus the space. We'll write another function that will score each generated string by comparing the randomly generated string to the goal.

A third function will repeatedly call generate and score, then if 100% of the letters are correct we are done. If the letters are not correct then we will generate a whole new string.To make it easier to follow your program's progress this third function should print out the best string generated so far and its score every 1000 tries.

### Self Check Challenge

See if you can improve upon the program in the self check by keeping letters that are correct and only modifying one character in the best string so far. This is a type of algorithm in the class of ‘hill climbing' algorithms, that is we only keep the result if it is better than the previous one.

[Video on YouTube](https://www.youtube.com/watch?v=yZS_vb549cc)

## 1.13 Object-Oriented Programming in Python: Defining Classes

We stated earlier that Python is an object-oriented programming language. So far, we have used a number of built-in classes to show examples of data and control structures. One of the most powerful features in an object-oriented programming language is the ability to allow a programmer (problem solver) to create new classes that model data that is needed to solve the problem.

Remember that we use abstract data types to provide the logical description of what a data object looks like (its state) and what it can do (its **methods**). By building a class that implements an abstract data type, a programmer can take advantage of the abstraction process and at the same time provide the details necessary to actually use the abstraction in a program. Whenever we want to implement an abstract data type, we will do so with a new class.

### 1.13.1 A `Fraction` Class

A very common example to show the details of implementing a user-defined class is to construct a class to implement the abstract data type `Fraction`. We have already seen that Python provides a number of numeric classes for our use. There are times, however, that it would be most appropriate to be able to create data objects that look like fractions to the user.

A fraction such as $\frac{3}{5}$ consists of two parts. The top value, known as the numerator, can be any integer. The bottom value, called the denominator, can be any integer greater than 0 (negative fractions have a negative numerator). Although it is possible to create a floating point approximation for any fraction, in this case we would like to represent the fraction as an exact value.

The operations for the `Fraction` type will allow a `Fraction` data object to behave like any other numeric value. We need to be able to add, subtract, multiply, and divide fractions. We also want to be able to show fractions using the standard “slash” form, for example 3/5. In addition, all fraction methods should return results in their lowest terms so that no matter what computation is performed, we always end up with the most common form.

In Python, we define a new class by providing a name and a set of method definitions that are syntactically similar to function definitions. For this example,

```text
class Fraction:
   # the methods go here
```

provides the framework for us to define the methods. The first method that all classes should provide is the constructor. The constructor defines the way in which data objects are created. To create a `Fraction` object, we will need to provide two pieces of data, the numerator and the denominator. In Python, the constructor method is always called \_\_init\_\_ (two underscores before and after `init`), as shown in [Listing 1.13.1](#1131-a-fraction-class).

```python title="Listing 1.13.1."
class Fraction:
  """Class Fraction"""
  def __init__(self, top, bottom):
    """Constructor definition"""
    self.num = top
    self.den = bottom
```

Notice that the formal parameter list contains three items (`self`, `top`, `bottom`). `self` is a special parameter that will always be used as a reference back to the object itself. It must always be the first formal parameter; however, it will never be given an actual parameter value upon invocation. As described earlier, fractions require two pieces of state data, the numerator and the denominator. The notation `self.num` in the constructor defines the `Fraction` object to have an internal data object called `num` as part of its state. Likewise, `self.den` creates the denominator. The values of the two formal parameters are initially assigned to the state, allowing the new `Fraction` object to know its starting value.

To create an instance of the `Fraction` class, we must invoke the constructor. This happens by using the name of the class and passing actual values for the necessary state (note that we never directly `invoke __init__`). For example,

```text
my_fraction = Fraction(3, 5)
```

creates an object called `my_fraction` representing the fraction $\frac {3}{5}$ (three-fifths). [Figure 1.13.2](#fraction1) shows this object as it is now implemented.

![Figure 5: An Instance of the Fraction Class](pictures/introduction/fraction1.png "Figure 1.13.2. Figure 5: An Instance of the Fraction Class")

The next thing we need to do is implement the behavior that the abstract data type requires. To begin, consider what happens when we try to print a `Fraction` object.

```text
>>> my_fraction = Fraction(3, 5)
>>> print(my_fraction)
<__main__.Fraction object at 0x103203eb8>
```

The `Fraction` object, `my_fraction`, does not know how to respond to this request to print. The `print` function requires that the object convert itself into a string so that the string can be written to the output. The only choice `my_fraction` has is to show the actual reference that is stored in the variable (the address itself). This is not what we want.

There are two ways we can solve this problem. One is to define a method called `show` that will allow the `Fraction` object to print itself as a string. We can implement this method as shown in [Listing 1.13.3](#1131-a-fraction-class). If we create a `Fraction` object as before we can ask it to show itself (in other words, print itself in the proper format). Unfortunately, this does not work in general. In order to make printing work properly, we need to tell the `Fraction` class how to convert itself into a string. This is what the `print` function needs in order to do its job.

```python title="Listing 1.13.3."
def show(self):
print(f"{self.num}/{self.den}")
```

```text
>>> my_fraction = Fraction(3, 5)
>>> my_fraction.show()
3/5
>>> print(my_fraction)
<__main__.Fraction object at 0x40bce9ac>
```

In Python, all classes have a set of standard methods that are provided but may not work properly. One of these, `__str__`, is the method to convert an object into a string. The default implementation for this method is to return the instance address string as we have already seen. What we need to do is provide a better implementation for this method. We will say that this implementation **overrides** the previous one, or that it redefines the method's behavior.

To do this, we simply define a method with the name `__str__` and give it a new implementation as shown in [Listing 1.13.4](#1131-a-fraction-class). This definition does not need any other information except the special parameter `self`. In turn, the method will build a string representation by converting each piece of internal state data to a string and then placing a `/` character in between the strings using string concatenation. The resulting string will be returned any time a `Fraction` object is asked to convert itself to a string. Notice the various ways that this function is used.

```python title="Listing 1.13.4."
def __str__(self):
return f"{self.num}/{self.den}"
```

```text
>>> my_fraction = Fraction(3, 5)
>>> print(my_fraction)
3/5
>>> print(f"I ate {my_fraction} of pizza")
I ate 3/5 of pizza
>>> my_fraction.__str__()
'3/5'
>>> str(my_fraction)
'3/5'
```

We can override many other methods for our new `Fraction` class. Some of the most important of these are the basic arithmetic operations. We would like to be able to create two `Fraction` objects and then add them together using the standard `+` notation. At this point, if we try to add two fractions, we get the following:

```text
>>> f1 = Fraction(1, 4)
>>> f2 = Fraction(1, 2)
>>> f1 + f2
Traceback (most recent call last):
File "<stdin>", line 1, in <module>
TypeError: unsupported operand type(s) for +: 'Fraction' and 'Fraction'
```

If you look closely at the error, you see that the problem is that the `+` operator does not understand the `Fraction` operands. We can fix this by providing the `Fraction` class with a method that overrides the addition method. In Python, this method is called `__add__` and it requires two parameters. The first, `self`, is always needed, and the second represents the other operand in the expression. For example,

```text
f1.__add__(f2)
```

would ask the `Fraction` object `f1` to add the `Fraction` object `f2` to itself. This can be written in the standard notation, `f1 + f2`.

Two fractions must have the same denominator to be added. The easiest way to make sure they have the same denominator is to simply use the product of the two denominators as a common denominator so that $\frac {a}{b} + \frac {c}{d} = \frac {ad}{bd} + \frac {cb}{bd} = \frac{ad+cb}{bd}$. The implementation is shown in [Listing 1.13.5](#1131-a-fraction-class). The addition function returns a new `Fraction` object with the numerator and denominator of the sum. We can use this method by writing a standard arithmetic expression involving fractions, assigning the result of the addition, and then printing our result.

```python title="Listing 1.13.5."
def __add__(self, other_fraction):
    new_num = self.num * other_fraction.den + \
    self.den * other_fraction.num
    new_den = self.den * other_fraction.den

    return Fraction(new_num, new_den)
```

```text
>>> f1 = Fraction(1, 4)
>>> f2 = Fraction(1, 2)
>>> print(f1 + f2)
6/8
```

The addition method works as we desire, but one thing could be better. Note that $6/8$ is the correct result ($\frac {1}{4} + \frac {1}{2}$) but that it is not in the “lowest terms” representation. The best representation would be $3/4$. In order to be sure that our results are always in the lowest terms, we need a helper function that knows how to reduce fractions. This function will need to look for the greatest common divisor, or GCD. We can then divide the numerator and the denominator by the GCD and the result will be reduced to lowest terms.

The best-known algorithm for finding the greatest common divisor is Euclid's algorithm, which will be discussed in detail in Chapter 8. It states that the greatest common divisor of two integers $m$ and $n$ is $n$ if $n$ divides $m$ evenly. However, if $n$ does not divide $m$ evenly, then the answer is the greatest common divisor of $n$ and the remainder of $m$ divided by $n$. We will simply provide an iterative implementation here (see [Listing 1.13.6](#1131-a-fraction-class)). Note that this implementation of the GCD algorithm works only when the denominator is positive. This is acceptable for our fraction class because we have said that a negative fraction will be represented by a negative numerator.

```python title="Listing 1.13.6."
def gcd(m, n):
    while m % n != 0:
        m, n = n, m % n
    return n

print(gcd(20, 10))
```

Now we can use this function to help reduce any fraction. To put a fraction in lowest terms, we will divide the numerator and the denominator by their greatest common divisor. So, for the fraction $6/8$, the greatest common divisor is 2. Dividing the top and the bottom by 2 creates a new fraction, $3/4$ (see [Listing 1.13.7](#1131-a-fraction-class)).

```python title="Listing 1.13.7."
def __add__(self, other_fraction):
    new_num = self.num * other_fraction.den + self.den * other_fraction.num
    new_den = self.den * other_fraction.den
    common = gcd(new_num, new_den)
    return Fraction(new_num // common, new_den // common)
```

Our `Fraction` object now has two very useful methods as depicted in [Figure 1.13.8](#fraction2).

![Figure 6: An Instance of the Fraction Class with Two Methods](pictures/introduction/fraction2.png "Figure 1.13.8. Figure 6: An Instance of the Fraction Class with Two Methods")

```text
>>> f1 = Fraction(1, 4)
>>> f2 = Fraction(1, 2)
>>> print(f1 + f2)
3/4
```

An additional group of methods that we need to include in our example `Fraction` class will allow two fractions to compare themselves to one another. Assume we have two `Fraction` objects, `f1` and `f2`. `f1==f2` will only be `True` if they are references to the same object. Two different objects with the same numerators and denominators would not be equal under this implementation. This is called **shallow equality** (see [Figure 1.13.9](#fraction3)).

![Figure 7: Shallow Equality Versus Deep Equality](pictures/introduction/fraction3.png "Figure 1.13.9. Figure 7: Shallow Equality Versus Deep Equality")

We can create **deep equality** (equality by the same value, not the same reference) by overriding the `__eq__` method (see [Figure 1.13.9](#fraction3)). The `__eq__` method is another standard method available in any class. The `__eq__` method compares two objects and returns `True` if their values are the same, `False` otherwise.

In the `Fraction` class, we can implement the `__eq__` method by again putting the two fractions in common terms and then comparing the numerators (see [Listing 1.13.10](#1131-a-fraction-class)). It is important to note that there are other relational operators that can be overridden. For example, the `__le__` method provides the less than or equal functionality.

```python title="Listing 1.13.10."
def __eq__(self, other_fraction):
    first_num = self.num * other_fraction.den
    second_num = other_fraction.num * self.den

    return first_num == second_num
```

The complete `Fraction` class, up to this point, is shown in [Listing 1.13.11](#1131-a-fraction-class). We leave the remaining arithmetic and relational methods as exercises.

```python title="Listing 1.13.11."
def gcd(m, n):
    while m % n != 0:
        m, n = n, m % n
    return n

class Fraction:
    def __init__(self, top, bottom):
        self.num = top
        self.den = bottom

    def __str__(self):
        return "{:d}/{:d}".format(self.num, self.den)

    def __eq__(self, other_fraction):
        first_num = self.num * other_fraction.den
        second_num = other_fraction.num * self.den

        return first_num == second_num

    def __add__(self, other_fraction):
        new_num = self.num * other_fraction.den + self.den * other_fraction.num
        new_den = self.den * other_fraction.den
        cmmn = gcd(new_num, new_den)
        return Fraction(new_num // cmmn, new_den // cmmn)

    def show(self):
        print("{:d}/{:d}".format(self.num, self.den))

x = Fraction(1, 2)
x.show()
y = Fraction(2, 3)
print(y)
print(x + y)
print(x == y)
```

#### Self Check

To make sure you understand how operators are implemented in Python classes, and how to properly write methods, write some methods to implement `*, /,` and `-` . Also implement comparison operators \> and \<

```python

```

[Video on YouTube](https://www.youtube.com/watch?v=gFb9tvJZHXo)

### 1.13.2 Inheritance: Logic Gates and Circuits

Our final section will introduce another important aspect of object-oriented programming. **Inheritance** is the ability of one class to be related to another class in much the same way that people can be related to one another. Children inherit characteristics from their parents. Similarly, Python child classes can inherit characteristic data and behavior from a parent class. These classes are often referred to as **subclasses** and **superclasses**.

[Figure 1.13.12](#inheritance1) shows the built-in Python collections and their relationships to one another. We call a relationship structure such as this an **inheritance hierarchy**. For example, the list is a *child* of the sequential collection. In this case, we call the list the child and the *sequence* the parent (or *subclass list* and *superclass sequence*). This is often referred to as an **Is-a relationship** (the list Is-a sequential collection). This implies that lists inherit important characteristics from sequences, namely the ordering of the underlying data and operations such as concatenation, repetition, and indexing.

![Figure 8: An Inheritance Hierarchy for Python Collections](pictures/introduction/inheritance1.png "Figure 1.13.12. Figure 8: An Inheritance Hierarchy for Python Collections")

Lists, tuples, and strings are all examples of sequential collections. They all inherit common data organization and operations. However, each of them is distinct based on whether the data is homogeneous and whether the collection is immutable. The children all gain from their parents but distinguish themselves by adding additional characteristics.

By organizing classes in this hierarchical fashion, object-oriented programming languages allow previously written code to be extended to meet the needs of a new situation. In addition, by organizing data in this hierarchical manner, we can better understand the relationships that exist. We can be more efficient in building our abstract representations.

To explore this idea further, we will construct a **simulation**, an application to simulate digital circuits. The basic building block for this simulation will be the logic gate. These electronic switches represent Boolean algebra relationships between their input and their output. In general, gates have a single output line. The value of the output is dependent on the values given on the input lines.

AND gates have two input lines, each of which can be either 0 or 1 (representing `False` or `True`, respectively). If both of the input lines have the value 1, the resulting output is 1. However, if either or both of the input lines is 0, the result is 0. OR gates also have two input lines and produce a 1 if one or both of the input values is a 1. In the case where both input lines are 0, the result is 0.

NOT gates differ from the other two gates in that they have only a single input line. The output value is simply the opposite of the input value. If 0 appears on the input, 1 is produced on the output. Similarly, 1 produces 0. [Figure 1.13.13](#truthtable) shows how each of these gates is typically represented. Each gate also has a **truth table** of values showing the input-to-output mapping that is performed by the gate.

![Figure 9: Three Types of Logic Gates](pictures/introduction/truthtable.png "Figure 1.13.13. Figure 9: Three Types of Logic Gates")

By combining these gates in various patterns and then applying a set of input values, we can build circuits that have logical functions. [Figure 1.13.14](#circuit1) shows a circuit consisting of two AND gates, one OR gate, and a single NOT gate. The output lines from the two AND gates feed directly into the OR gate, and the resulting output from the OR gate is given to the NOT gate. If we apply a set of input values to the four input lines (two for each AND gate), the values are processed and a result appears at the output of the NOT gate. [Figure 1.13.14](#circuit1) also shows an example with values.

![Figure 10: A Circuit](pictures/introduction/circuit1.png "Figure 1.13.14. Figure 10: A Circuit")

In order to implement a circuit, we will first build a representation for logic gates. Logic gates are easily organized into a class inheritance hierarchy as shown in [Figure 1.13.15](#gates). At the top of the hierarchy, the `LogicGate` class represents the most general characteristics of logic gates: namely, a label for the gate and an output line. The next level of subclasses breaks the logic gates into two families, those that have one input line and those that have two. Below that, the specific logic functions of each appear.

![Figure 11: An Inheritance Hierarchy for Logic Gates](pictures/introduction/gates.png "Figure 1.13.15. Figure 11: An Inheritance Hierarchy for Logic Gates")

We can now start to implement the classes by starting with the most general, `LogicGate`. As noted earlier, each gate has a label for identification and a single output line. In addition, we need methods to allow a user of a gate to ask the gate for its label.

The other behavior that every logic gate needs is the ability to know its output value. This will require that the gate perform the appropriate logic based on the current input. In order to produce output, the gate needs to know specifically what that logic is. This means calling a method to perform the logic computation. The complete class is shown in [Listing 1.13.16](#1132-inheritance-logic-gates-and-circuits).

```python title="Listing 1.13.16."
class LogicGate:
    def __init__(self, lbl):
        self.label = lbl
        self.output = None

    def get_label(self):
        return self.label

    def get_output(self):
        self.output = self.perform_gate_logic()
        return self.output
```

At this point, we will not implement the `perform_gate_logic` function. The reason for this is that we do not know how each gate will perform its own logic operation. Those details will be included by each individual gate that is added to the hierarchy. This is a very powerful idea in object-oriented programming. We are writing a method that will use code that does not exist yet. The parameter `self` is a reference to the actual gate object invoking the method. Any new logic gate that gets added to the hierarchy will simply need to implement the `perform_gate_logic` function and it will be used at the appropriate time. Once done, the gate can provide its output value. This ability to extend a hierarchy that currently exists and provide the specific functions that the hierarchy needs to use the new class is extremely important for reusing existing code.

We categorized the logic gates based on the number of input lines, as shown in [Figure 1.13.15](#gates): the AND gate and OR gate both have two input lines, whereas the NOT gate has only one. `LogicGate` has two subclasses: `BinaryGate`, which will add two input lines, and `UnaryGate`, which will have only a single input line. In computer circuit design, these lines are sometimes called *pins*, so we will use that terminology in our implementation.

[Listing 1.13.16](#1132-inheritance-logic-gates-and-circuits) and [Listing 1.13.16](#1132-inheritance-logic-gates-and-circuits) implement these two classes. The constructors in both of these classes start with an explicit call to the constructor of the parent class using the parent's `__init__` method. When creating an instance of the `BinaryGate` class, we first want to initialize any data items that are inherited from `LogicGate`. In this case, that means the label for the gate. The constructor then goes on to add the two input lines (`pin_a` and `pin_b`). This is a very common pattern that you should always use when building class hierarchies. Child class constructors need to call parent class constructors and then move on to their own distinguishing data.

```python title="Listing 1.13.17."
class BinaryGate(LogicGate):
    def __init__(self, lbl):
        LogicGate.__init__(self, lbl)
        self.pin_a = None
        self.pin_b = None

    def get_pin_a(self):
        return int(input(f"Enter pin A input for gate \
        {self.get_label()}: "))

    def get_pin_b(self):
        return int(input(f"Enter pin B input for gate \
        {self.get_label()}: "))
```

```python title="Listing 1.13.18."
class UnaryGate(LogicGate):
    def __init__(self, lbl):
        LogicGate.__init__(self, lbl)
        self.pin = None

    def get_pin(self):
        return int(input(f"Enter pin input for gate \
        {self.get_label()}: "))
```

Python also has a function called `super` which can be used in place of explicitly naming the parent class. This is a more general mechanism and is widely used, especially when a class has more than one parent. In our example above, `LogicGate.__init__(self, lbl)` could be replaced with `super().__init__(lbl)`, `super(UnaryGate, self).__init__(lbl)`, or `super().__init__("UnaryGate", lbl)`. The specific details are beyond the scope of this text.

The only behavior that the `BinaryGate` class adds is the ability to get the values from the two input lines. Since these values come from some external place, we will simply ask the user to provide them via an input statement. The same implementation occurs for the `UnaryGate` class except that there is only one input line.

Now that we have a general class for gates depending on the number of input lines, we can build specific gates that have unique behavior. For example, the `AndGate` class will be a subclass of `BinaryGate` since AND gates have two input lines. As before, the first line of the constructor calls upon the parent class constructor (`BinaryGate`), which in turn calls its parent class constructor (`LogicGate`). Note that the `AndGate` class does not provide any new data since it inherits two input lines, one output line, and a label.

The only thing `AndGate` needs to add is the specific behavior that performs the Boolean operation that was described earlier. This is the place where we can provide the `perform_gate_logic` method. For an AND gate, this method first must get the two input values and then only return 1 if both input values are 1. The complete class is shown in [Listing 1.13.19](#1132-inheritance-logic-gates-and-circuits).

```python title="Listing 1.13.19."
class AndGate(BinaryGate):
    def __init__(self, lbl):
        super().__init__(lbl)

    def perform_gate_logic(self):
        a = self.get_pin_a()
        b = self.get_pin_b()
        if a == 1 and b == 1:
            return 1
        else:
            return 0
```

We can show the `AndGate` class in action by creating an instance and asking it to compute its output. The following session shows an `AndGate` object, `g1`, that has an internal label `"G1"`. When we invoke the `get_output` method, the object must first call its `perform_gate_logic` method which in turn queries the two input lines. Once the values are provided, the correct output is shown.

```text
>>> g1 = AndGate("G1")
>>> g1.get_output()
Enter pin A input for gate G1: 1
Enter pin B input for gate G1: 0
0
```

The same development can be done for OR gates and NOT gates. The `OrGate` class will also be a subclass of `BinaryGate` and the `NotGate` class will extend the `UnaryGate` class. Both of these classes will need to provide their own `perform_gate_logic` functions, as this is their specific behavior.

We can use a single gate by first constructing an instance of one of the gate classes and then asking the gate for its output (which will in turn need inputs to be provided). For example:

```text
>>> g2 = OrGate("G2")
>>> g2.get_output()
Enter pin A input for gate G2: 1
Enter pin B input for gate G2: 1
1
>>> g2.get_output()
Enter pin A input for gate G2: 0
Enter pin B input for gate G2: 0
0
>>> g3 = NotGate("G3")
>>> g3.get_output()
Enter pin input for gate G3: 0
1
```

Now that we have the basic gates working, we can turn our attention to building circuits. In order to create a circuit, we need to connect gates together, the output of one flowing into the input of another. To do this, we will implement a new class called `Connector`.

The `Connector` class will not reside in the gate hierarchy. It will, however, use the gate hierarchy in that each connector will have two gates, one on either end (see [Figure 1.13.20](#connector)). This relationship is very important in object-oriented programming. It is called the **Has-a relationship**. Recall earlier that we used the phrase *Is-a relationship* to say that a child class is related to a parent class, for example `UnaryGate` Is-a `LogicGate`.

![Figure 12: A Connector Connects the Output of One Gate to the Input of Another](pictures/introduction/connector.png "Figure 1.13.20. Figure 12: A Connector Connects the Output of One Gate to the Input of Another")

Now, with the `Connector` class, we say that a `Connector` Has-a `LogicGate`, meaning that connectors will have instances of the `LogicGate` class within them but are not part of the hierarchy. When designing classes, it is very important to distinguish between those that have the Is-a relationship (which requires inheritance) and those that have Has-a relationships (with no inheritance).

[Listing 1.13.21](#1132-inheritance-logic-gates-and-circuits) shows the `Connector` class. The two gate instances within each connector object will be referred to as the `from_gate` and the `to_gate`, recognizing that data values will flow from the output of one gate into an input line of the next. The call to `set_next_pin` is very important for making connections (see [Listing 1.13.22](#1132-inheritance-logic-gates-and-circuits)). We need to add this method to our gate classes so that each `to_gate` can choose the proper input line for the connection.

```python title="Listing 1.13.21."
class Connector:
    def __init__(self, fgate, tgate):
        self.from_gate = fgate
        self.to_gate = tgate

        tgate.set_next_pin(self)

    def get_from(self):
        return self.from_gate

    def get_to(self):
        return self.to_gate
```

```python title="Listing 1.13.22."
def set_next_pin(self, source):
    if self.pin_a == None:
        self.pin_a = source
    else:
        if self.pin_b == None:
            self.pin_b = source
        else:
            raise RuntimeError("Error: NO EMPTY PINS")
```

In the `BinaryGate` class, for gates with two possible input lines, the connector must be connected to only one line. If both of them are available, we will choose `pin_a` by default. If `pin_a` is already connected, then we will choose `pin_b`. It is not possible to connect to a gate with no available input lines.

Now it is possible to get input from two places: externally, as before, and from the output of a gate that is connected to that input line. This requires a change to the `get_pin_a` and `get_pin_b` methods (see [Listing 1.13.23](#1132-inheritance-logic-gates-and-circuits)). If the input line is not connected to anything (`None`), then ask the user externally as before. However, if there is a connection, the connection is accessed and `from_gate`'s output value is retrieved. This in turn causes that gate to process its logic. This continues until all input is available and the final output value becomes the required input for the gate in question. In a sense, the circuit works backwards to find the input necessary to finally produce output.

```python title="Listing 1.13.23."
def get_pin_a(self):
    if self.pin_a == None:
        return input(
            f"Enter pin A input for gate \
            {self.get_label()}: "
        )
    else:
        return self.pin_a.get_from().get_output()
```

The following fragment constructs the circuit shown earlier in the section:

```text
>>> g1 = AndGate("G1")
>>> g2 = AndGate("G2")
>>> g3 = OrGate("G3")
>>> g4 = NotGate("G4")
>>> c1 = Connector(g1, g3)
>>> c2 = Connector(g2, g3)
>>> c3 = Connector(g3, g4)
```

The outputs from the two AND gates (`g1` and `g2`) are connected to the OR gate (`g3`) and that output is connected to the NOT gate (`g4`). The output from the NOT gate is the output of the entire circuit. For example:

```text
>>> g4.get_output()
Enter pin A input for gate G1: 0
Enter pin B input for gate G1: 1
Enter pin A input for gate G2: 1
Enter pin B input for gate G2: 1
0
```

Try it yourself using ActiveCode 4.

```python
class LogicGate:

    def __init__(self, lbl):
        self.name = lbl
        self.output = None

    def get_label(self):
        return self.name

    def get_output(self):
        self.output = self.perform_gate_logic()
        return self.output


class BinaryGate(LogicGate):

    def __init__(self, lbl):
        super(BinaryGate, self).__init__(lbl)

        self.pin_a = None
        self.pin_b = None

    def get_pin_a(self):
        if self.pin_a == None:
            return int(input("Enter pin A input for gate " + self.get_label() + ": "))
        else:
            return self.pin_a.get_from().get_output()

    def get_pin_b(self):
        if self.pin_b == None:
            return int(input("Enter pin B input for gate " + self.get_label() + ": "))
        else:
            return self.pin_b.get_from().get_output()

    def set_next_pin(self, source):
        if self.pin_a == None:
            self.pin_a = source
        else:
            if self.pin_b == None:
                self.pin_b = source
            else:
                print("Cannot Connect: NO EMPTY PINS on this gate")


class AndGate(BinaryGate):

    def __init__(self, lbl):
        BinaryGate.__init__(self, lbl)

    def perform_gate_logic(self):

        a = self.get_pin_a()
        b = self.get_pin_b()
        if a == 1 and b == 1:
            return 1
        else:
            return 0

class OrGate(BinaryGate):

    def __init__(self, lbl):
        BinaryGate.__init__(self, lbl)

    def perform_gate_logic(self):

        a = self.get_pin_a()
        b = self.get_pin_b()
        if a == 1 or b == 1:
            return 1
        else:
            return 0

class UnaryGate(LogicGate):

    def __init__(self, lbl):
        LogicGate.__init__(self, lbl)

        self.pin = None

    def get_pin(self):
        if self.pin == None:
            return int(input("Enter pin input for gate " + self.get_label() + ": "))
        else:
            return self.pin.get_from().get_output()

    def set_next_pin(self, source):
        if self.pin == None:
            self.pin = source
        else:
            print("Cannot Connect: NO EMPTY PINS on this gate")


class NotGate(UnaryGate):

    def __init__(self, lbl):
        UnaryGate.__init__(self, lbl)

    def perform_gate_logic(self):
        if self.get_pin():
            return 0
        else:
            return 1


class Connector:

    def __init__(self, fgate, tgate):
        self.from_gate = fgate
        self.to_gate = tgate

        tgate.set_next_pin(self)

    def get_from(self):
        return self.from_gate

    def get_to(self):
        return self.to_gate


def main():
    g1 = AndGate("G1")
    g2 = AndGate("G2")
    g3 = OrGate("G3")
    g4 = NotGate("G4")
    c1 = Connector(g1, g3)
    c2 = Connector(g2, g3)
    c3 = Connector(g3, g4)
    print(g4.get_output())

main()
```

#### Self Check

Create a two new gate classes, one called NorGate the other called NandGate. NandGates work like AndGates that have a Not attached to the output. NorGates work lake OrGates that have a Not attached to the output.

Create a series of gates that prove the following equality NOT (( A and B) or (C and D)) is that same as NOT( A and B ) and NOT (C and D). Make sure to use some of your new gates in the simulation.

```python
class LogicGate:

    def __init__(self,n):
        self.name = n
        self.output = None

    def get_label(self):
        return self.name

    def get_output(self):
        self.output = self.perform_gate_logic()
        return self.output


class BinaryGate(LogicGate):

    def __init__(self,n):
        LogicGate.__init__(self,n)

        self.pin_a = None
        self.pin_b = None

    def get_pin_a(self):
        if self.pin_a == None:
            return int(input("Enter Pin A input for gate "+self.get_label()+"-->"))
        else:
            return self.pin_a.get_from().get_output()

    def get_pin_b(self):
        if self.pin_b == None:
            return int(input("Enter Pin B input for gate "+self.get_label()+"-->"))
        else:
            return self.pin_b.get_from().get_output()

    def set_next_pin(self,source):
        if self.pin_a == None:
            self.pin_a = source
        else:
            if self.pin_b == None:
                self.pin_b = source
            else:
                print("Cannot Connect: NO EMPTY PINS on this gate")


class AndGate(BinaryGate):

    def __init__(self,n):
        BinaryGate.__init__(self,n)

    def perform_gate_logic(self):

        a = self.get_pin_a()
        b = self.get_pin_b()
        if a==1 and b==1:
            return 1
        else:
            return 0

class OrGate(BinaryGate):

    def __init__(self,n):
        BinaryGate.__init__(self,n)

    def perform_gate_logic(self):

        a = self.get_pin_a()
        b = self.get_pin_b()
        if a ==1 or b==1:
            return 1
        else:
            return 0

class UnaryGate(LogicGate):

    def __init__(self,n):
        LogicGate.__init__(self,n)

        self.pin = None

    def get_pin(self):
        if self.pin == None:
            return int(input("Enter Pin input for gate "+self.get_label()+"-->"))
        else:
            return self.pin.get_from().get_output()

    def set_next_pin(self,source):
        if self.pin == None:
            self.pin = source
        else:
            print("Cannot Connect: NO EMPTY PINS on this gate")


class NotGate(UnaryGate):

    def __init__(self,n):
        UnaryGate.__init__(self,n)

    def perform_gate_logic(self):
        if self.get_pin():
            return 0
        else:
            return 1


class Connector:

    def __init__(self, fgate, tgate):
        self.from_gate = fgate
        self.to_gate = tgate

        tgate.set_next_pin(self)

    def get_from(self):
        return self.from_gate

    def get_to(self):
        return self.to_gate



def main():
   g1 = AndGate("G1")

   print(g1.get_output())

main()
```

[Video on YouTube](https://www.youtube.com/watch?v=brrpvAlzOyM)

## 1.14 Summary

- Computer science is the study of problem solving.
- Computer science uses abstraction as a tool for representing both processes and data.
- Abstract data types allow programmers to manage the complexity of a problem domain by hiding the details of the data.
- Python is a powerful, yet easy-to-use, object-oriented language.
- Lists, tuples, and strings are built in Python sequential collections.
- Dictionaries and sets are nonsequential collections of data.
- Classes allow programmers to implement abstract data types.
- Programmers can override standard methods as well as create new methods.
- Classes can be organized into hierarchies.
- A class constructor should always invoke the constructor of its parent before continuing on with its own data and behavior.

## 1.15 Key Terms

**Table 1.15.1.**

|  |  |  |
| --- | --- | --- |
| abstract data type (ADT) | formatted strings | override |
| abstraction | Has-a relationship | procedural abstraction |
| algorithm | implementation-independent | programming |
| class | information hiding | prompt |
| computable | inheritance | `self` |
| data abstraction | inheritance hierarchy | set |
| data structure | interface | shallow equality |
| data type | Is-a relationship | simulation |
| deep equality | list | string |
| dictionary | list comprehension | subclass |
| encapsulation | method | superclass |
| exception | mutability | truth table |
| f-string | object | tuple |
| format operator |  |  |
