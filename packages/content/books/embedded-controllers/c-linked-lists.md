# C Linked Lists

## 11.1 Introduction

A linked list is an alternate way to collect together a number of instances of a given data type. Compared to arrays, linked lists offer the advantages of not requiring contiguous memory for the collection and an easy way to re-order the collection by simply swapping pointers. As we shall see later, linked lists are also very flexible when it comes to adding or deleting items to the collection. On the downside, linked lists require somewhat more memory than arrays (since space for pointers must be included), and arrays offer consistent fast access to any member of the array (linked lists require that the list be "walked along" in order to get to a given member). To create a linked list, a pointer to the structure type is included in the definition of the structure. Once the instances of the structure type are created, they are strung together by placing appropriate addresses in the pointer field.

A graphical example is shown below with four instances of some structure:

![Four structures, A, B, C and D. The pointer of A holds the address of B, that of B the address of C, that of C the address of D, and that of D is 0](pictures/figure-11-1.svg "Figure 11.1, linked list")

Imagine that each structure is 100 bytes in size. Further, assume that `A` is located at memory address 1000 (spanning 1000 to 1099), `B` is a located at address 2000, `C` at 3000, and `D` at 4000. Each structure contains a pointer to the next one in the list. `A` contains a pointer to the address of `B`, `B` to `C`, and so forth. For example, the value of `A`’s pointer is 2000 (the memory address of `B`), while the value of `C`’s pointer is 4000 (the address of `D`).

Note that `&A` is the top of the list, and that the last item signifies that no items remain by having its pointer set to `0`. Further, these four items could be linked in any manner by simply changing the pointer values. Finally, items `A`, `B`, `C`, and `D` may reside anywhere in the memory map; they need not be contiguous. In contrast, if we were to make an array out of these structures, they would need to be packed into memory in sequence in order to be indexed properly. That is, if `A` were located at address 1000, `B` would have to be at 1100, `C` at 1200, and `D` at 1300, as they are each 100 bytes in size[^1]. If you wanted to rearrange the structures (e.g., to sort them), add new ones or delete existing ones, this would require quite a bit of work with an array. These tasks are much easier with a linked list because the structures themselves aren’t manipulated, only the associated pointers.

## 11.2 Linked List Example

Now for a concrete example. A typical structure definition may look something like this:

```c
struct Marmot (
	struct Marmot *NextMarmot;
	float Age;
	float Weight;
};
```

We could declare three instances of Marmots and link them together as follows:

```c
struct Marmot Larry = { 0, 3.4,  19.7 };
struct Marmot Jane = { &Larry, 2.5, 13.1 };
struct Marmot Felix = { &Jane, 2.9, 15.6 };
```

`Felix` is at the top of the list, while `Larry` is at the bottom. Note that the items must be declared in inverse order since the pointer reference must exist prior to assignment (i.e., `Jane` must exist in order for `Felix` to use `Jane`'s address). It is common to also declare a pointer to use as the head of the list. Thus, we might also add:

```c
struct Marmot *MarmotList = &Felix;
```

Thus, the following are true:

`Felix.NextMarmot` points to `Jane`\
`MarmotList->NextMarmot` points to `Jane`\
`Jane.NextMarmot` points to `Larry`\
`MarmotList->NextMarmot->NextMarmot` points to `Larry`\
`Larry.NextMarmot` is `0`\
`MarmotList->NextMarmot->NextMarmot->NextMarmot` is `0`

The final line of pointers to pointers is not very practical. To get around this, we can use a temporary pointer. Below is an example function that takes the head of a `Marmot` list as its argument, and then prints out the ages of all of the `Marmot`s in the list.

```c
void PrintMarmotAges( struct Marmot *top )
{
	struct Marmot *temp;

	temp = top; /* initialize pointer to top of list */

	while( temp ) /* true only if marmot exists */
	{
		printf( "%f\n", temp->Age );
		temp = temp->NextMarmot );
	}
}
```

It would be called like so:

```c
PrintMarmotAges( MarmotList );
```

Note that we could've reused `top` rather than use the local `temp` in this case. If the head of the list will be needed for something else in the function though, then the local variable will be required (i.e., since `temp = temp->NextMarmot` effectively erases the prior value of `temp`, we lose the head of the list as we walk down the list).

## 11.3 Exercise

A bipolar transistor can be described (partially) with the following information: A part number (such as "2N3904"), a typical beta, and maximum ratings for Pd, Ic, and BVceo. Using the data below, create a program that would allow the user to search for devices that meet a minimum specified requirement for beta, Pd, Ic, or BVceo. Devices that meet the performance spec would be printed out in a table (all data fields shown). If no devices meet the spec, an appropriate message should be printed instead. For example, a user could search for devices that have a Pd of at least 25 watts. All devices with Pd >= 25.0 would be printed out.

| `Device` | `Beta` | `Pd(W)` | `Ic(A)` | `BVceo(V)` |
| --- | --- | --- | --- | --- |
| `2N3904` | `150` | `.35` | `.2` | `40` |
| `2N2202` | `120` | `.5` | `.3` | `35` |
| `2N3055` | `60` | `120` | `10` | `90` |
| `2N1013` | `95` | `50` | `4` | `110` |
| `MPE106` | `140` | `15` | `1.5` | `35` |
| `MC1301` | `80` | `10` | `.9` | `200` |
| `ECG1201` | `130` | `1.3` | `1.1` | `55` |

[^1]: Array indexing works by simply multiplying the index value by the size of the arrayed item, and then using this value as an offset from the starting address. Thus, in this example, item\[2\] (i.e., `C`) is found by multiplying the index of 2 by the size of 100 bytes to achieve a 200 offset from the starting location of address 1000, or 1200. Remember, item\[0\] is `A`, while item\[1\] is `B`, and item\[2\] is `C`.
