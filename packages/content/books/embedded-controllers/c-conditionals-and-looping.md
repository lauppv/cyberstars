# C Conditionals and Looping

## 7.1 Conditionals

C uses a fairly standard if/else construct for basic conditionals. They may be nested and each portion may consist of several statements. The condition itself may have multiple elements and be formed in either positive or negative logic. The basic construct is:

```c
if( test condition(s)... )
{
	//...do stuff...
}
```

The else portion is optional and looks like:

```c
if( test condition(s).. )
{
	//...do stuff...
}
else
{
	//...do other stuff...
}
```

If there is only a single statement in the block (i.e., between the braces), the braces may be removed if desired:

```c
if( test condition(s).. )
	//...single statement...
else
	//...do other statement...
```

The test condition may check for numerous possibilities. The operators are:

|  |  |
| --- | --- |
| `==` | equality |
| `!=` | inequality |
| `>` | greater than |
| `<` | less than |
| `>=` | greater than or equal to |
| `<=` | less than or equal to |

*Figure 7.1, relational operators*

It is very important to note that equality uses a double equal sign. A single equal sign is an assignment operation. Don’t think “equals”, think “same as”, with one symbol for each word. You may also use Boolean (logic) operators, as shown in Figure 7.2.

|  |  |
| --- | --- |
| `\|\|` | OR |
| `&&` | AND |
| `!` | NOT |

*Figure 7.2, logical operators*

Note that the logical operators do **not** behave the same as the similarly named bitwise operators. For example, a logical AND returns TRUE if its two arguments are non-zero, not necessarily the same bits. That is `1 & 2` yields `0`, but `1 && 2` yields TRUE. **TRUE is taken to be any non-zero value.** Any variable or expression that evaluates to a value other than zero is logically TRUE. If the result is zero, then it is logically FALSE. Time for some examples. The conditional is written as a fragment with an explanation following:

```c
if( a==6 )
	/* taken only if the variable a is a 6 */

if( b!=7 )
	/* taken as long as the variable b isn’t 7 */

if( (a==6) && (b!=7) )
	/* taken as long as a is 6 and b is something other than 7 */

if( (a==6) || (b!=7) )
	/* taken as long as a is 6 or b is something other than 7 */

if( a==0 )
	/* taken if a is zero */

if( !a )
	/* another way of saying taken if a is zero */

if( a!=0 )
	/* taken if a is not zero */

if( a )
	/* another way of saying taken if a is not zero */
```

How you word something is up to you. The following two code fragments are equivalent:

```c
if( a==b )
	do_x();
else
	do_y();

if( a!=b )
	do_y();
else
	do_x();
```

It is very common for new programmers to use `=` when they want `==`. This can have disastrous results. Consider the following code fragment:

```c
if( a=b )
```

What does this do? At first glance, you might think it tests to see if `a` and `b` are the same. It does nothing of the kind! Instead, it assigns the value of `b` to `a` and then checks to see if that value is non-zero. In other words, it does this:

```c
a=b;
if( a )
```

A trick to help you with this, at least with constants, is to reverse the normal order. Instead of writing `if( a==6 )`, use `if( 6==a )`. This way, if you accidentally use a single equal sign, the compiler will cough up a syntax error.

## 7.2 Nesting

If a multiple condition won’t cut it, you can nest if/else tests. Nesting conditionals is easy:

```c
if( test condition(s).. )
{
	if( other tests.. )
	{
	}
	else
	{
	}
}
else
{
	if( still other tests.. )
	{
	}
	else
	{
	}
}
```

You can go many levels deep if you desire. Note that C, unlike Python, doesn’t *require* the indenting shown, but it is expected formatting. For selection of a single value out of a list, you can use the switch/case construct. The template looks like:

```c
switch( test_variable )
{
	case value_1:
		//...do stuff...
		break;
	case value_2:
		//...do other stuff...
		break;
	default:
		//...do stuff for a value not in the list...
		break;
}
```

The `default` section is optional. Also, it does not have to be the final item in the list. If a `break` is left out, the code will simply fall through to the next case, otherwise code execution jumps to the closing brace. Also, cases can be stacked together. The action statements for each case may include any legal statements including assignments, function calls, `if/else`, other `switch/case`, and so on. Note that you cannot check for ranges, nor can the cases be expressions. The cases must be discrete values. The following example shows all of these. The action statements are replaced with simple comments.

```c
switch( x )
{
	case 1:
		/* This code performed only if x is 1, then jump to closing
		brace */
		break;

	case 2:
		/* This code performed only if x is 2, then jump to closing
		brace */
		break;

	case 3:
		/* This code performed only if x is 3, but continue to next
		case (no break statement) */
	case 4:
	case 5:
		/* This code performed only if x is 3, 4, or 5,  */
		break;

	default:
		/* this code performed only if x is not any of 1,2,3,4, or
		5, then jump to closing brace (redundant here) */
		break;
}
```

Sometimes it is very handy to replace the numeric constants with `#define` values. For example, you might be choosing from a menu of different circuits. You would create some `#define` values for each at the start of the file (or in a header file) as so:

```c
#define VOLTAGE_DIVIDER		1
#define EMITTER_FEEDBACK	2
#define COLLECTOR_FEEDBACK	3
/* etc... */
```

You would then write a much more legible switch/case like so:

```c
switch( bias_choice )
{
	case VOLTAGE_DIVIDER:
		/* do volt div stuff */
		break;

	case EMITTER_FEEDBACK:
		/* do emit fdbk stuff */
		break;
	/* and so on... */
}
```

## 7.3 Looping

There are three looping constructs in C. They are `while()`, `do-while()`, and `for()`. `do-while()` is really just a `while()` with the loop continuation test at the end instead of the beginning. Therefore, you always get at least one iteration. The continuation test follows the same rules as the `if()` construct. Here are the `while()` and `do-while()` templates:

```c
while( test condition(s)... )
{
	//...statements to iterate...
}

do {
	//..statements to iterate...
} while( test condition(s)... )
```

Here are some examples:

```c
while( a<10 )
{
	/* Perhaps a is incremented in here.
	   If a starts off at 10 or more, this loop never executes */
}

do {
	/* Perhaps a is incremented in here.
	   If a starts off at 10 or more, this loop executes once */
} while( a<10 )

while( a<10 && b )
{
	/* This loop continues until a is 10 or more, or b is zero.
	   Either condition will halt the loop. Variable a must be
	   less than 10 and b must be non-zero for the loop to
	   continue */
}
```

Usually, loops use some form of counter. The obvious way to implement a counter is with a statement like:

```c
a=a+1;	/* add one to the current value of a */
```

C has increment and decrement operators, `++` and `--`, so you can say things like:

```c
a++;	/* add one to the current value of a */
a--;	/* subtract one from the current value of a */
```

C also has a shortcut mode for most operations. Here are two examples:

```c
a+=1;	/* equivalent to a=a+1; or a++; */
a*=2;	/* equivalent to a=a*2; */
```

You will see all three forms of increment in example and production code, although the increment and decrement operators are generally preferred.

The `for()` construct is generally preferred over the `while()` if a specific number of iterations are known. The template is:

```c
for( initialization(s); termination test(s); increment(s) )
{
	..statements to iterate..
}
```

Here is an example using the variable a as a counter that starts at 0 and proceeds to 9 by adding one each time. The loop iterates 10 times.

```c
for( a=0; a<10; a++ )
{
	/* stuff to do ten times */
}
```

The following example is similar, but adds 2 at each loop, thus iterating 5 times.

```c
for( a=0; a<10; a+=2 )
{
	/* stuff to do five times */
}
```

The next example uses multiples. Note the use of commas.

```c
for( a=0, b=1; a<10; a++, b*=3  )
{
	/* stuff to do ten times */
}
```

In this case two variables are initialized. Also, at each loop completion, `a` is incremented by 1 and `b` is multiplied by 3. Note that `b` is not used in the termination section, although it could be.

If the iterated block within the braces consists of only a single statement, the braces may be left out (just like in the `if/else` construct). Loops may be nested and contain any legal C statements including assignments, conditionals, function calls and the like. They may also be terminated early through the use of the break statement. As in the `switch/case` construct, the `break` command redirects program flow to the closing brace. Here is an example:

```c
for( a=0, b=2; a<7; a++ )
{
	while( b<a*10 )
		b*=2;

	if( b > 50 )
		break;
}
```

Note that the `if()` is not part of the `while()`. This is visually reinforced by the use of indents and spacing, but that’s not what makes it so. The code would behave the same even if it was entered like so:

```c
for( a=0, b=2; a<7; a++ ){ while( b<a*10 ) b*=2; if( b>50 ) break;}
```

Obviously, the former style is much easier to read than the later. It is **strongly** recommended that you follow the first style when you write code.

OK, what does the code fragment do? First, it sets `a` to 0 and `b` to 2. Then, the `while()` checks to see if `b` is less than 10 times `a`. 2 is not less than 0, so the `while()` doesn’t iterate. Next, the `if()` checks to see if `b` is more than 50. It’s not, so the `break` isn’t executed. That concludes the first iteration. For the second iteration, `a` is incremented to 1 and checked to see if it’s still less than 7. It is, so the loop continues and enters the `while()`. `b` is smaller than 10 times `a` (2<10), so `b` is doubled to 4. This is still smaller so it’s doubled again to 4, and again to 8. Finally, it is doubled to 16. It is now larger than 10 times `a` so the `while()` loop exits. The `if()` isn’t true as 16 is not larger than 50 so the `break` isn’t taken. We wind up finishing iteration two by incrementing `a` to 2. The `while()` loop starts because `b` (16) is less than 10 times `a` (now 20). The loop will only execute once, leaving `b` at 32. This is still less than 50, so the `break` is ignored. The `for()` closes by incrementing `a` to 3. On the next iteration both the `while()` and `if()` are ignored as `b` is less than 10 times `a` as well less than 50. All that happens as that `a` is incremented to 4. Now that `a` is 4, the `while()` starts again (32<40). `b` is doubled to 64. That’s greater than 10 times `a`, so the `while()` exits. `b` is now greater than 50 so the `if()` is taken. This results in executing the `break` statement that directs program flow to the closing brace of the `for()` loop. Execution picks up at the line following the closing brace and we are all done with the `for()` loop (no, `a` never gets to 7). This example is admittedly a little tricky to follow and not necessarily the best coding practice, but it does illustrate how the various parts operate.

## 7.4 While or For?

So, which do you use, a `while()` or a `for()`? You can make simple loops with either of them but `for()` loops are handy in that the initialization, termination, and increment are all in one spot. With `while()` loops, you only specify the termination, so you must remember to write the variable initializations before the loop as well as the increments within the loop. If you forget either of these your loop will behave erratically. It may fail to terminate altogether, resulting in an infinite loop, as shown below.

```c
a=0;

while( a<10 )
{
	printf(“hello\n”);
}
```

This code fragment doesn’t print the word *hello* ten times, it prints *hello* forever (or better to say until you forcibly terminate the program)! Although `a` was initialized and tested, it was never incremented. You need an `a++;` (or similar) within that loop.

## 7.5 Exercises

1. Write the code to examine the value of the variable `X`. If it’s less than zero, the message *negative value* should be printed.

2. Write the code to examine the value of the variable `X`. If it’s equal to zero, the message *zero value* should be printed.

3. Write the code to compare the values of the variables `X` and `Y`. The greater value should be printed.

4. Write the code to examine the values of the variables `X` and `Y`. If both `X` and `Y` are greater than zero, increment `X` by one.

5. Write the code necessary to print the message *Error!* six times but without using six sequential `printf()` calls.

6. Write the code required to control a loop so that it continues so long as the variable `K` is less than 50.

7. Write the code needed to cycle the variable `R` from 100 to 200 in steps of 5 (i.e., 100, 105, 110, etc.).

8. Explain the practical difference between a `while` loop and a `do-while` loop.
