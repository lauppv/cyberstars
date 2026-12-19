# 5 Searching and Sorting

## 5.1 Objectives

- To be able to explain and implement sequential search and binary search.
- To be able to explain and implement selection sort, bubble sort, merge sort, quick sort, insertion sort, and Shell sort.
- To understand the idea of hashing as a search technique.
- To understand the map abstract data type.
- To implement the map abstract data type using hashing.

## 5.2 Searching

We will now turn our attention to some of the most common problems that arise in computing, those of searching and sorting. In this section we will study searching. We will return to sorting later in the chapter. Searching is the algorithmic process of finding a particular item in a collection of items. A search typically returns either `True` or `False` when queried on whether an item is present. On occasion a search may be modified to return where the item is found. For our purposes here, we will simply concern ourselves with the question of membership.

In Python, there is a very easy way to ask whether an item is in a list of items. We use the `in` operator.

```text
>>> 15 in [3, 5, 2, 4, 1]
False
>>> 3 in [3, 5, 2, 4, 1]
True
>>>
```

Even though this is easy to write, an underlying process must be carried out to answer the question. It turns out that there are many different ways to search for the item. What we are interested in here is how these algorithms work and how they compare to one another.

## 5.3 The Sequential Search

When data items are stored in a collection such as a list, we say that they have a linear or sequential relationship. Each data item is stored in a position relative to the others. In Python lists, these relative positions are the index values of the individual items. Since these index values are ordered, it is possible for us to visit them in sequence. This process gives rise to our first search technique, the **sequential search**.

[Figure 5.3.1](#seqsearch) shows that if we start at the first item in the list and move from item to item, we follow the underlying sequential order until we either find what we are looking for or run out of items, which would mean the item we were searching for was not present.

![Figure 1: Sequential Search of a List of Integers](pictures/searching-and-sorting/seqsearch.png "Figure 5.3.1. Figure 1: Sequential Search of a List of Integers")

The Python implementation for this algorithm is shown in [Listing 5.3.2](#53-the-sequential-search). The function needs two items (the list and the item we are looking for) and returns a Boolean value as to whether it is present.

```python title="Listing 5.3.2."
def sequential_search(a_list, item):
    pos = 0

    while pos < len(a_list):
        if a_list[pos] == item:
            return True
        pos = pos + 1

    return False


test_list = [1, 2, 32, 8, 17, 19, 42, 13, 0]
print(sequential_search(test_list, 3))
print(sequential_search(test_list, 13))
```

### 5.3.1 Analysis of Sequential Search

To analyze searching algorithms, we need to decide on a basic unit of computation. Recall that this is typically the common step that must be repeated in order to solve the problem. For searching, it makes sense to count the number of comparisons performed. Each comparison may or may not discover the item we are looking for. In addition, we make another assumption here. The list of items is not ordered in any way. The items have been placed randomly into the list. In other words, the probability that the item we are looking for is in any particular position is exactly the same for each position of the list.

If the item is not in the list, the only way to know that is to compare it against every item present. If there are $n$ items, then the sequential search requires $n$ comparisons to discover that the item is not there. In the case where the item is in the list, the analysis is not so straightforward. There are actually three different scenarios that can occur. In the best case we will find the item in the first place we look, at the beginning of the list. We will need only one comparison. In the worst case, we will not discover the item until the very last comparison, the *n*-th comparison.

What about the average case? On average, we will find the item about half way into the list; that is, we will compare against $\frac{n}{2}$ items. Recall, however, that as $n$ gets large, the coefficients, no matter what they are, become insignificant in our approximation, so the complexity of the sequential search is $O(n)$. [Table 5.3.3](#531-analysis-of-sequential-search) summarizes these results.

**Table 5.3.3.** Table 1: Comparisons Used in a Sequential Search of an Unordered List

| **Case** | **Best Case** | **Worst Case** | **Average Case** |
| --- | --- | --- | --- |
| item is present | $1$ | $n$ | $\frac{n}{2}$ |
| item is not present | $n$ | $n$ | $n$ |

We assumed earlier that the items in our collection had been randomly placed so that there is no relative order between the items. What would happen to the sequential search if the items were ordered in some way? Would we be able to gain any efficiency in our search technique?

Assume that the list of items was constructed so that the items are in ascending order, from low to high. If the item we are looking for is present in the list, the chance of it being in any one of the $n$ positions is still the same as before. We will still have the same number of comparisons to find the item. However, if the item is not present there is a slight advantage. [Figure 5.3.4](#seqsearch2) shows this process as the algorithm looks for the item 50. Notice that items are still compared in sequence until 54. At this point, however, we know something extra. Not only is 54 not the item we are looking for, but no other elements beyond 54 can work either since the list is sorted. In this case, the algorithm does not have to continue looking through all of the items to report that the item was not found. It can stop immediately. [Listing 5.3.5](#531-analysis-of-sequential-search) shows this variation of the sequential search function.

![Figure 2: Sequential Search of an Ordered List of Integers](pictures/searching-and-sorting/seqsearch2.png "Figure 5.3.4. Figure 2: Sequential Search of an Ordered List of Integers")

```python title="Listing 5.3.5."
def ordered_sequential_search(a_list, item):
    pos = 0

    while pos < len(a_list):
        if a_list[pos] == item:
            return True
        if a_list[pos] > item:
            return False
        pos = pos + 1

    return False


test_list = [0, 1, 2, 8, 13, 17, 19, 32, 42]
print(ordered_sequential_search(test_list, 3))
print(ordered_sequential_search(test_list, 13))
```

[Table 5.3.6](#531-analysis-of-sequential-search) summarizes these results. Note that in the best case we might discover that the item is not in the list by looking at only one item. On average, we will know after looking through only $\frac {n}{2}$ items. However, this technique is still $O(n)$. In summary, a sequential search is improved by ordering the list only in the case where we do not find the item.

**Table 5.3.6.** Table 2: Comparisons Used in Sequential Search of an Ordered List

|  |  |  |  |
| --- | --- | --- | --- |
| item is present | $1$ | $n$ | $\frac{n}{2}$ |
| item not present | $1$ | $n$ | $\frac{n}{2}$ |

#### Self Check

**1.** Q-3: Suppose you are doing a sequential search of the list \[15, 18, 2, 19, 18, 0, 8, 14, 19, 14\]. How many comparisons would you need to do in order to find the key 18?

- A. 5
- B. 10
- C. 4
- D. 2

> [!NOTE] Answer
> The right answer: D.
>
> - A. Five comparisons would get the second 18 in the list.
> - B. You do not need to search the entire list, only until you find the key you are looking for.
> - C. No, remember in a sequential search you start at the beginning and check each key until you find what you are looking for or exhaust the list.
> - D. In this case only 2 comparisons were needed to find the key.

**2.** Q-4: Suppose you are doing a sequential search of the ordered list \[3, 5, 6, 8, 11, 12, 14, 15, 17, 18\]. How many comparisons would you need to do in order to find the key 13?

- A. 10
- B. 5
- C. 7
- D. 6

> [!NOTE] Answer
> The right answer: C.
>
> - A. You do not need to search the entire list, since it is ordered you can stop searching when you have compared with a value larger than the key.
> - B. Since 11 is less than the key value 13 you need to keep searching.
> - C. Since 14 is greater than the key value 13 you can stop.
> - D. Because 12 is less than the key value 13 you need to keep going.

## 5.4 The Binary Search

It is possible to take greater advantage of the ordered list if we are clever with our comparisons. In the sequential search, when we compare against the first item, there are at most $n-1$ more items to look through if the first item is not what we are looking for. Instead of searching the list in sequence, a **binary search** will start by examining the middle item. If that item is the one we are searching for, we are done. If it is not the correct item, we can use the ordered nature of the list to eliminate half of the remaining items. If the item we are searching for is greater than the middle item, we know that the entire first (left) half of the list as well as the middle item can be eliminated from further consideration. The item, if it is in the list, must be in the second (right) half.

We can then repeat the process with the left half. Start at the middle item and compare it against what we are looking for. Again, we either find it or split the list in half, therefore eliminating another large part of our possible search space. [Figure 5.4.1](#binsearch) shows how this algorithm can quickly find the value 54. The complete function is shown in [Listing 5.4.2](#54-the-binary-search).

![Figure 3: Binary Search of an Ordered List of Integers](pictures/searching-and-sorting/binsearch.png "Figure 5.4.1. Figure 3: Binary Search of an Ordered List of Integers")

```python title="Listing 5.4.2."
def binary_search(a_list, item):
    first = 0
    last = len(a_list) - 1

    while first <= last:
        midpoint = (first + last) // 2
        if a_list[midpoint] == item:
            return True
        elif item < a_list[midpoint]:
            last = midpoint - 1
        else:
            first = midpoint + 1

    return False


test_list = [0, 1, 2, 8, 13, 17, 19, 32, 42]

print(binary_search(test_list, 3))
print(binary_search(test_list, 13))
```

Before we move on to the analysis, we should note that this algorithm is a great example of a divide and conquer strategy. *Divide and conquer* means that we divide the problem into smaller pieces, solve the smaller pieces in some way, and then reassemble the whole problem to get the result. When we perform a binary search of a list, we first check the middle item. If the item we are searching for is less than the middle item, we can simply perform a binary search of the left half of the original list. Likewise, if the item is greater, we can perform a binary search of the right half. Either way, this is a recursive call to the binary search function passing a smaller list. [Listing 5.4.3](#54-the-binary-search) shows this recursive version.

```python title="Listing 5.4.3."
def binary_search_rec(a_list, item):
    if len(a_list) == 0:
        return False
    midpoint = len(a_list) // 2
    if a_list[midpoint] == item:
        return True
    elif item < a_list[midpoint]:
        return binary_search_rec(a_list[:midpoint], item)
    else:
        return binary_search_rec(a_list[midpoint + 1 :], item)


test_list = [0, 1, 2, 8, 13, 17, 19, 32, 42]

print(binary_search_rec(test_list, 3))
print(binary_search_rec(test_list, 13))
```

### 5.4.1 Analysis of Binary Search

To analyze the binary search algorithm, we need to recall that each comparison eliminates about half of the remaining items from consideration. What is the maximum number of comparisons this algorithm will require to check the entire list? If we start with $n$ items, about $\frac{n}{2}$ items will be left after the first comparison. After the second comparison, there will be about $\frac{n}{4}$. Then $\frac{n}{8}$, $\frac{n}{16}$, and so on. How many times can we split the list? [Table 5.4.4](#541-analysis-of-binary-search) helps us to see the answer.

**Table 5.4.4.** Table 3: Tabular Analysis for a Binary Search

| **Comparisons** | **Approximate Number of Items Left** |
| --- | --- |
| 1 | $\frac {n}{2}$ |
| 2 | $\frac {n}{4}$ |
| 3 | $\frac {n}{8}$ |
| … |  |
| $i$ | $\frac {n}{2^i}$ |

When we split the list enough times, we end up with a list that has just one item. Either that is the item we are looking for or it is not. Either way, we are done. The number of comparisons necessary to get to this point is $i$ where $\frac {n}{2^i} =1$. Solving for $i$ gives us $i=\log{n}$. The maximum number of comparisons is logarithmic with respect to the number of items in the list. Therefore, the binary search is $O(\log{n})$.

One additional analysis issue needs to be addressed. In the recursive solution shown above, the recursive call

`binary_search_rec(a_list[:midpoint], item)`

uses slicing operator to create the left half of the list that is then passed to the next invocation (similarly for the right half as well). The analysis that we did above assumed that slicing takes constant time. However, we know that in Python it is actually $O(k)$. This means that the binary search using slicing will not perform in strict logarithmic time. Luckily this can be remedied by passing the list along with the starting and ending indices. The indices can be calculated as we did in [Listing 5.4.2](#54-the-binary-search). We leave this implementation as an exercise.

Even though a binary search is generally better than a sequential search, it is important to note that for small values of $n$, the additional cost of sorting is probably not worth it. In fact, we should always consider whether it is cost effective to take on the extra work of sorting to gain searching benefits. If we can sort once and then search many times, the cost of the sort is not so significant. However, for large lists, sorting even once can be so expensive that simply performing a sequential search from the start may be the best choice.

#### Self Check

**1.** Q-3: Suppose you have the following sorted list \[3, 5, 6, 8, 11, 12, 14, 15, 17, 18\] and are using the recursive binary search algorithm. Which group of numbers correctly shows the sequence of comparisons used to find the key 8.

- A. 11, 5, 6, 8
- B. 12, 6, 11, 8
- C. 3, 5, 6, 8
- D. 18, 12, 6, 8

> [!NOTE] Answer
> The right answer: B.
>
> - A. Looks like you might be guilty of an off-by-one error. Remember the first position is index 0.
> - B. Binary search starts at the midpoint and halves the list each time.
> - C. Binary search does not start at the beginning and search sequentially, its starts in the middle and halves the list after each compare.
> - D. It appears that you are starting from the end and halving the list each time.

**2.** Q-4: Suppose you have the following sorted list \[3, 5, 6, 8, 11, 12, 14, 15, 17, 18\] and are using the recursive binary search algorithm. Which group of numbers correctly shows the sequence of comparisons used to search for the key 16?

- A. 11, 14, 17
- B. 18, 17, 15
- C. 14, 17, 15
- D. 12, 17, 15

> [!NOTE] Answer
> The right answer: D.
>
> - A. Looks like you might be guilty of an off-by-one error. Remember the first position is index 0.
> - B. Remember binary search starts in the middle and halves the list.
> - C. Looks like you might be off by one, be careful that you are calculating the midpont using integer arithmetic.
> - D. Binary search starts at the midpoint and halves the list each time. It is done when the list is empty.

## 5.5 Hashing

In previous sections we were able to make improvements in our search algorithms by taking advantage of information about where items are stored in the collection with respect to one another. For example, by knowing that a list was ordered, we could search in logarithmic time using a binary search. In this section we will attempt to go one step further by building a data structure that can be searched in $O(1)$ time. This concept is referred to as **hashing**.

In order to do this, we will need to know even more about where the items might be when we go to look for them in the collection. If every item is where it should be, then the search can use a single comparison to discover the presence of an item. We will see, however, that this is typically not the case.

A **hash table** is a collection of items which are stored in such a way as to make it easy to find them later. Each position of the hash table, often called a **slot**, can hold an item and is named by an integer value starting at 0. For example, we will have a slot named 0, a slot named 1, a slot named 2, and so on. Initially, the hash table contains no items so every slot is empty. We can implement a hash table by using a list with each element initialized to the special Python value `None`. [Figure 5.5.1](#hashtable) shows a hash table of size $m = 11$. In other words, there are $m$ slots in the table, named 0 through 10.

![Figure 4: Hash Table with 11 Empty Slots](pictures/searching-and-sorting/hashtable.png "Figure 5.5.1. Figure 4: Hash Table with 11 Empty Slots")

The mapping between an item and the slot where that item belongs in the hash table is called the **hash function**. The hash function will take any item in the collection and return an integer in the range of slot names between 0 and $m - 1$. Assume that we have the set of integer items 54, 26, 93, 17, 77, and 31. Our first hash function, sometimes referred to as the *remainder method*, simply takes an item and divides it by the table size, returning the remainder as its hash value ($h(item)=item \% 11$). [Table 5.5.2](#55-hashing) gives all of the hash values for our example items. Note that this remainder method (modulo) will typically be present in some form in all hash functions since the result must be in the range of slot names.

**Table 5.5.2.** Table 4: Simple Hash Function Using Remainders

| **Item** | **Hash Value** |
| --- | --- |
| 54 | 10 |
| 26 | 4 |
| 93 | 5 |
| 17 | 6 |
| 77 | 0 |
| 31 | 9 |

Once the hash values have been computed, we can insert each item into the hash table at the designated position as shown in [Figure 5.5.3](#hashtable2). Note that 6 of the 11 slots are now occupied. This is referred to as the **load factor**, and is commonly denoted by $\lambda = \frac {number\_of\_items}{table\_size}$. For this example, $\lambda = \frac {6}{11}$.

![Figure 5: Hash Table with Six Items](pictures/searching-and-sorting/hashtable2.png "Figure 5.5.3. Figure 5: Hash Table with Six Items")

Now when we want to search for an item, we simply use the hash function to compute the slot name for the item and then check the hash table to see if it is present. This searching operation is $O(1)$ since a constant amount of time is required to compute the hash value and then index the hash table at that location. If everything is where it should be, we have found a constant time search algorithm.

You can probably already see that this technique is going to work only if each item maps to a unique location in the hash table. For example, if the item 44 had been the next item in our collection, it would have a hash value of 0 ($44\ \%\ 11 = 0$). Since 77 also had a hash value of 0, we would have a problem. According to the hash function, two or more items would need to be in the same slot. This is referred to as a **collision** (it may also be called a *clash*). Clearly, collisions create a problem for the hashing technique. We will discuss them in detail later.

### 5.5.1 Hash Functions

Given a collection of items, a hash function that maps each item into a unique slot is referred to as a **perfect hash function**. If we know the items and the collection will never change, then it is possible to construct a perfect hash function. Unfortunately, given an arbitrary collection of items, there is no systematic way to construct a perfect hash function. Luckily, we do not need the hash function to be perfect to still gain performance efficiency.

One way to always have a perfect hash function is to increase the size of the hash table so that each possible value in the item range can be accommodated. This guarantees that each item will have a unique slot. Although this is practical for small numbers of items, it is not feasible when the number of possible items is large. For example, if the items were nine-digit Social Security numbers, this method would require almost one billion slots. If we only want to store data for a class of 25 students, we will be wasting an enormous amount of memory.

Our goal is to create a hash function that minimizes the number of collisions, is easy to compute, and evenly distributes the items in the hash table. To that end, there are a number of common ways to extend the simple remainder method. We will consider a few of them here.

The **folding method** for constructing hash functions begins by dividing the item into equal-sized pieces (the last piece may not be of equal size). These pieces are then added together to give the resulting hash value. For example, if our item was the phone number 436-555-4601, we would take the digits and divide them into groups of 2 (43, 65, 55, 46, 01). After the addition, $43 + 65 + 55 + 46 + 01$, we get 1. If we assume our hash table has 11 slots, then we need to perform the extra step of dividing by 11 and keeping the remainder. In this case $210\ \%\ 11$ is 1, so the phone number 436-555-4601 hashes to slot 1. Some folding methods go one step further and reverse every other piece before the addition. For the above example, we get $43 + 56 + 55 + 64 + 01 = 219$ which gives $219\ \%\ 11 = 10$.

Another numerical technique for constructing a hash function is called the **mid-square method**. We first square the item, and then extract some portion of the resulting digits. For example, if the item were 44, we would first compute $44 ^{2} = 1936$. By extracting the middle two digits, 93, and performing the remainder step, we get 5 ($93\ \%\ 11$). [Table 5.5.4](#551-hash-functions) shows items under both the remainder method and the mid-square method. You should verify that you understand how these values were computed.

**Table 5.5.4.** Table 5: Comparison of Remainder and Mid-Square Methods

| **Item** | **Remainder** | **Mid-Square** |
| --- | --- | --- |
| 54 | 10 | 3 |
| 26 | 4 | 7 |
| 93 | 5 | 9 |
| 17 | 6 | 8 |
| 77 | 0 | 4 |
| 31 | 9 | 6 |

We can also create hash functions for character-based items such as strings. For example, the word *cat* can be thought of as a sequence of ordinal values.

```text
>>> ord("c")
99
>>> ord("a")
97
>>> ord("t")
116
```

We can then take these three ordinal values, add them up, and use the remainder method to get a hash value (see [Figure 5.5.5](#stringhash)). [Listing 5.5.6](#551-hash-functions) shows a function called `hash_str` that takes a string and a table size and returns the hash value in the range from 0 to `table_size`-1.

![Figure 6: Hashing a String Using Ordinal Values](pictures/searching-and-sorting/stringhash.png "Figure 5.5.5. Figure 6: Hashing a String Using Ordinal Values")

```text title="Listing 5.5.6."
def hash_str(a_string, table_size):
    return sum([ord(c) for c in a_string]) % table_size
```

It is interesting to note that when using this hash function, anagrams will always be given the same hash value. To remedy this, we could use the position of the character as a weight. [Figure 5.5.7](#stringhash2) shows one possible way to use the positional value as a weighting factor. The modification to the `hash_str` function is left as an exercise.

![Figure 7: Hashing a String Using Ordinal Values with Weighting](pictures/searching-and-sorting/stringhash2.png "Figure 5.5.7. Figure 7: Hashing a String Using Ordinal Values with Weighting")

You may be able to think of a number of additional ways to compute hash values for items in a collection. The important thing to remember is that the hash function has to be efficient so that it does not become the dominant part of the storage and search process. If the hash function is too complex, then it becomes more work to compute the slot name than it would be to simply do a basic sequential or binary search as described earlier. This would quickly defeat the purpose of hashing.

### 5.5.2 Collision Resolution

We now return to the problem of collisions. When two items hash to the same slot, we must have a systematic method for placing the second item in the hash table. This process is called **collision resolution**. As we stated earlier, if the hash function is perfect, collisions will never occur. However, since this is often not possible, collision resolution becomes a very important part of hashing.

One method for resolving collisions looks into the hash table and tries to find another open slot to hold the item that caused the collision. A simple way to do this is to start at the original hash value position and then move in a sequential manner through the slots until we encounter the first slot that is empty. Note that we may need to go back to the first slot (circularly) to cover the entire hash table. This collision resolution process is referred to as **open addressing** in that it tries to find the next open slot or address in the hash table. By systematically visiting each slot one at a time, we are performing an open addressing technique called **linear probing**.

[Figure 5.5.8](#linearprobing1) shows an extended set of integer items under the simple remainder method hash function (54, 26, 93, 17, 77, 31, 44, 55, 20). [Table 5.5.2](#55-hashing) above shows the hash values for the original six items and [Figure 5.5.3](#hashtable2) shows the contents of a hash table with those six items. Let's see what happens when we attempt to place the additional three items into the table. When we attempt to place 44 into slot 0, a collision occurs. Under linear probing, we look sequentially, slot by slot, until we find an open position. In this case, we find slot 1.

Again, 55 should go in slot 0 but must be placed in slot 2 since it is the next open position. The final value of 20 hashes to slot 9. Since slot 9 is full, we begin to do linear probing. We visit slots 10, 0, 1, and 2, and finally find an empty slot at position 3.

![Figure 8: Collision Resolution with Linear Probing](pictures/searching-and-sorting/linearprobing1.png "Figure 5.5.8. Figure 8: Collision Resolution with Linear Probing")

Once we have built a hash table using open addressing and linear probing, it is essential that we utilize the same methods to search for items. Assume we want to look up the item 93. When we compute the hash value, we get 5. Looking in slot 5 reveals 93, and we can return `True`. What if we are looking for 20? Now the hash value is 9, and slot 9 is currently holding 31. We cannot simply return `False` since we know that there could have been collisions. We are now forced to do a sequential search, starting at position 10, looking until either we find the item 20 or we find an empty slot.

A disadvantage to linear probing is the tendency for **clustering**; items become clustered in the table. This means that if many collisions occur at the same hash value, a number of surrounding slots will be filled by the linear probing resolution. This will have an impact on other items that are being inserted, as we saw when we tried to add the item 20 above. A cluster of values hashing to 0 had to be skipped to finally find an open position. This cluster is shown in [Figure 5.5.9](#clustering).

![Figure 9: A Cluster of Items for Slot 0](pictures/searching-and-sorting/clustering.png "Figure 5.5.9. Figure 9: A Cluster of Items for Slot 0")

One way to deal with clustering is to extend the linear probing technique so that instead of looking sequentially for the next open slot, we skip slots, thereby more evenly distributing the items that have caused collisions. This will potentially reduce the clustering that occurs. [Figure 5.5.10](#linearprobing2) shows the items when collision resolution is done with what we will call a “plus 3” probe. This means that once a collision occurs, we will look at every third slot until we find one that is empty.

![Figure 10: Collision Resolution Using a Plus 3 Probe](pictures/searching-and-sorting/linearprobing2.png "Figure 5.5.10. Figure 10: Collision Resolution Using a Plus 3 Probe")

The general name for this process of looking for another slot after a collision is **rehashing**. With simple linear probing, the rehash function is $new\_hash = rehash(old\_hash)$ where $rehash(pos) = (pos + 1) \% size$. The plus 3 rehash can be defined as $rehash(pos) = (pos + 3) \% size$. In general, $rehash(pos) = (pos + skip) \% size$. It is important to note that the size of the skip must be such that all the slots in the table will eventually be visited. Otherwise, part of the table will be unused. To ensure this, it is often suggested that the table size be a prime number. This is the reason we have been using 11 in our examples.

A variation of the linear probing idea is called **quadratic probing**. Instead of using a constant skip value, we use a rehash function that increments the hash value by 1, 3, 5, 7, 9, and so on. This means that if the first hash value is $h$, the successive values are $h + 1$, $h + 4$, $h + 9$, $h + 16$, and so on. In general, the $i$ will be $i ^ {2}$ and $rehash(pos) = (h + i ^ {2}) \% size$. In other words, quadratic probing uses a skip consisting of successive perfect squares. [Figure 5.5.11](#quadratic) shows our example values after they are placed using this technique.

![Figure 11: Collision Resolution with Quadratic Probing](pictures/searching-and-sorting/quadratic.png "Figure 5.5.11. Figure 11: Collision Resolution with Quadratic Probing")

An alternative method for handling the collision problem is to allow each slot to hold a reference to a collection (or chain) of items. **Chaining** allows many items to exist at the same location in the hash table. When collisions happen, the item is still placed in the proper slot of the hash table. As more and more items hash to the same location, the difficulty of searching for the item in the collection increases. [Figure 5.5.12](#chaining) shows the items as they are added to a hash table that uses chaining to resolve collisions.

![Figure 12: Collision Resolution with Chaining](pictures/searching-and-sorting/chaining.png "Figure 5.5.12. Figure 12: Collision Resolution with Chaining")

When we want to search for an item, we use the hash function to generate the slot where it should reside. Since with chaining each slot holds a collection, we use a searching technique to decide whether the item is present. The advantage is that on the average there are likely to be many fewer items in each slot, so the search is perhaps more efficient. We will look at the analysis for hashing at the end of this section.

#### Self Check

**1.** Q-1: In a hash table of size 13 which index positions would the following two keys map to? 27, 130

- A. 1, 10
- B. 13, 0
- C. 1, 0
- D. 2, 3

> [!NOTE] Answer
> The right answer: C.
>
> - A. Be careful to use modulo not integer division
> - B. Don't divide by two, use the modulo operator.
> - C. 27 % 13 == 1 and 130 % 13 == 0
> - D. Use the modulo operator

**2.** Q-2: Suppose you are given the following set of keys to insert into a hash table that holds exactly 11 values: 113 , 117 , 97 , 100 , 114 , 108 , 116 , 105 , 99 Which of the following best demonstrates the contents of the hash table after all the keys have been inserted using linear probing?

- A. 100, \_\_, \_\_, 113, 114, 105, 116, 117, 97, 108, 99
- B. 99, 100, \_\_, 113, 114, \_\_, 116, 117, 105, 97, 108
- C. 100, 113, 117, 97, 14, 108, 116, 105, 99, \_\_, \_\_
- D. 117, 114, 108, 116, 105, 99, \_\_, \_\_, 97, 100, 113

> [!NOTE] Answer
> The right answer: B.
>
> - A. It looks like you may have been doing modulo 2 arithmentic. You need to use the hash table size as the modulo value.
> - B. Using modulo 11 arithmetic and linear probing gives these values
> - C. It looks like you are using modulo 10 arithmetic, use the table size.
> - D. Be careful to use modulo not integer division.

### 5.5.3 Implementing the Map Abstract Data Type

One of the most useful Python collections is the dictionary. Recall that a dictionary is an associative data type where you can store key-data pairs. The key is used to look up the associated data value. We often refer to this idea as a **map**.

The map abstract data type is defined as follows. The structure is an unordered collection of associations between a key and a data value. The keys in a map are all unique so that there is a one-to-one relationship between a key and a value. The operations are given below.

- `Map()` creates a new empty map.
- `put(key, val)` adds a new key–value pair to the map. If the key is already in the map, it replaces the old value with the new value.
- `get(key)` takes a key and returns the matching value stored in the map or `None` otherwise.
- `del` deletes the key–value pair from the map using a statement of the form `del map[key]`.
- `size()` returns the number of key–value pairs stored in the map.
- `in` return `True` for a statement of the form `key in map` if the given key is in the map, `False` otherwise.

One of the great benefits of a dictionary is the fact that given a key, we can look up the associated data value very quickly. In order to provide this fast look-up capability, we need an implementation that supports an efficient search. We could use a list with sequential or binary search, but it would be even better to use a hash table as described above since looking up an item in a hash table can approach $O(1)$ performance.

In [Listing 5.5.13](#553-implementing-the-map-abstract-data-type) we use two lists to create a `HashTable` class that implements the map abstract data type. One list, called `slots`, will hold the key items and a parallel list, called `data`, will hold the data values. When we look up a key, the corresponding position in the data list will hold the associated data value. We will treat the key list as a hash table using the ideas presented earlier. Note that the initial size for the hash table has been chosen to be 11. Although this is arbitrary, it is important that the size be a prime number so that the collision resolution algorithm can be as efficient as possible.

```text title="Listing 5.5.13."
class HashTable:
    def __init__(self):
        self.size = 11
        self.slots = [None] * self.size
        self.data = [None] * self.size
```

As seen in [Listing 5.5.14](#553-implementing-the-map-abstract-data-type), `hash_function` implements the simple remainder method. The collision resolution technique is linear probing with a “plus 1” rehash value. The `put` function (see [Listing 5.5.14](#553-implementing-the-map-abstract-data-type)) assumes that there will eventually be an empty slot unless the key is already present in the `self.slots`. It computes the original hash value and if that slot is not empty, iterates the `rehash` function until an empty slot occurs. If a nonempty slot already contains the key, the old data value is replaced with the new data value.

```text title="Listing 5.5.14."
def put(self, key, data):
    hash_value = self.hash_function(key, len(self.slots))

    if self.slots[hash_value] is None:
        self.slots[hash_value] = key
        self.data[hash_value] = data
    else:
        if self.slots[hash_value] == key:
            self.data[hash_value] = data  # replace
        else:
            next_slot = self.rehash(hash_value, len(self.slots))
            while (
                self.slots[next_slot] is not None
                and self.slots[next_slot] != key
            ):
                next_slot = self.rehash(next_slot, len(self.slots))

            if self.slots[next_slot] is None:
                self.slots[next_slot] = key
                self.data[next_slot] = data
            else:
                self.data[next_slot] = data

def hash_function(self, key, size):
    return key % size

def rehash(self, old_hash, size):
    return (old_hash + 1) % size
```

The `get` function (see [Listing 5.5.15](#553-implementing-the-map-abstract-data-type)) begins by computing the initial hash value. If the value is not in the initial slot, `rehash` is used to locate the next possible position. Notice that line 14 guarantees that the search will terminate by checking to make sure that we have not returned to the initial slot. If that happens, we have exhausted all possible slots and the item must not be present.

The final methods of the `HashTable` class provide additional dictionary functionality. We overload the `__getitem__` and `__setitem__` methods to allow access using `[]`. This means that once a `HashTable` has been created, the familiar index operator will be available. We leave the remaining methods as exercises.

```python title="Listing 5.5.15."
def get(self, key):
    start_slot = self.hash_function(key, len(self.slots))

    position = start_slot
    while self.slots[position] is not None:
        if self.slots[position] == key:
            return self.data[position]
        else:
            position = self.rehash(position, len(self.slots))
            if position == start_slot:
                return None

def __getitem__(self, key):
    return self.get(key)

def __setitem__(self, key, data):
    self.put(key, data)
```

The following session shows the `HashTable` class in action. First we will create a hash table and store some items with integer keys and string data values.

```python
>>> h = HashTable()
>>> h[54] = "cat"
>>> h[26] = "dog"
>>> h[93] = "lion"
>>> h[17] = "tiger"
>>> h[77] = "bird"
>>> h[31] = "cow"
>>> h[44] = "goat"
>>> h[55] = "pig"
>>> h[20] = "chicken"
>>> h.slots
[77, 44, 55, 20, 26, 93, 17, None, None, 31, 54]
>>> h.data
['bird', 'goat', 'pig', 'chicken', 'dog', 'lion',
       'tiger', None, None, 'cow', 'cat']
```

Next we will access and modify some items in the hash table. Note that the value for the key 20 is being replaced.

```python
>>> h[20]
'chicken'
>>> h[17]
'tiger'
>>> h[20] = "duck"
>>> h[20]
'duck'
>>> h.data
['bird', 'goat', 'pig', 'duck', 'dog', 'lion',
       'tiger', None, None, 'cow', 'cat']
>> print(h[99])
None
```

The complete hash table example can be found in ActiveCode 1.

```python
class HashTable:
    def __init__(self):
        self.size = 11
        self.slots = [None] * self.size
        self.data = [None] * self.size

    def put(self, key, data):
        hash_value = self.hash_function(key, len(self.slots))

        if self.slots[hash_value] is None:
            self.slots[hash_value] = key
            self.data[hash_value] = data
        else:
            if self.slots[hash_value] == key:
                self.data[hash_value] = data  # replace
            else:
                next_slot = self.rehash(hash_value, len(self.slots))
                while (
                    self.slots[next_slot] is not None
                    and self.slots[next_slot] != key
                ):
                    next_slot = self.rehash(next_slot, len(self.slots))

                if self.slots[next_slot] is None:
                    self.slots[next_slot] = key
                    self.data[next_slot] = data
                else:
                    self.data[next_slot] = data

    def hash_function(self, key, size):
        return key % size

    def rehash(self, old_hash, size):
        return (old_hash + 1) % size

    def get(self, key):
        start_slot = self.hash_function(key, len(self.slots))

        position = start_slot
        while self.slots[position] is not None:
            if self.slots[position] == key:
                return self.data[position]
            else:
                position = self.rehash(position, len(self.slots))
                if position == start_slot:
                    return None

    def __getitem__(self, key):
        return self.get(key)

    def __setitem__(self, key, data):
        self.put(key, data)

h = HashTable()
h[54] = "cat"
h[26] = "dog"
h[93] = "lion"
h[17] = "tiger"
h[77] = "bird"
h[31] = "cow"
h[44] = "goat"
h[55] = "pig"
h[20] = "chicken"
print(h.slots)
print(h.data)
print(h[20])
print(h[17])
h[20] = "duck"
print(h[20])
print(h[99])
```

### 5.5.4 Analysis of Hashing

We stated earlier that in the best case hashing would provide an $O(1)$, constant time search technique. However, due to collisions, the number of comparisons is typically not so simple. Even though a complete analysis of hashing is beyond the scope of this text, we can state some well-known results that approximate the number of comparisons necessary to search for an item.

The most important piece of information we need to analyze the use of a hash table is the load factor, $\lambda$. Conceptually, if $\lambda$ is small, then there is a lower chance of collisions, meaning that items are more likely to be in the slots where they belong. If $\lambda$ is large, meaning that the table is filling up, then there are more and more collisions. This means that collision resolution is more difficult, requiring more comparisons to find an empty slot. With chaining, increased collisions means an increased number of items on each chain.

As before, we will have a result for both a successful and an unsuccessful search. For a successful search using open addressing with linear probing, the average number of comparisons is approximately $\frac{1}{2}\left(1+\frac{1}{1-\lambda}\right)$ and an unsuccessful search gives $\frac{1}{2}\left(1+\left(\frac{1}{1-\lambda}\right)^2\right)$ If we are using chaining, the average number of comparisons is $1 + \frac {\lambda}{2}$ for the successful case, and simply $\lambda$ comparisons if the search is unsuccessful.

## 5.6 Sorting

Sorting is the process of placing elements from a collection in some kind of order. For example, a list of words could be sorted alphabetically or by length. A list of cities could be sorted by population, by area, or by zip code. We have already seen a number of algorithms that were able to benefit from having a sorted list (recall the final anagram example and the binary search).

There are many, many sorting algorithms that have been developed and analyzed. This suggests that sorting is an important area of study in computer science. Sorting a large number of items can take a substantial amount of computing resources. Like searching, the efficiency of a sorting algorithm is related to the number of items being processed. For small collections, a complex sorting method may be more trouble than it is worth. The overhead may be too high. On the other hand, for larger collections, we want to take advantage of as many improvements as possible. In this section we will discuss several sorting techniques and compare them with respect to their running time.

Before getting into specific algorithms, we should think about the operations that can be used to analyze a sorting process. First, it will be necessary to compare two values to see which is smaller (or larger). In order to sort a collection, it will be necessary to have some systematic way to compare values to see if they are out of order. The total number of comparisons will be the most common way to measure a sort procedure. Second, when values are not in the correct position with respect to one another, it may be necessary to exchange them. This exchange is a costly operation and the total number of exchanges will also be important for evaluating the overall efficiency of the algorithm.

## 5.7 The Bubble Sort

The **bubble sort** makes multiple passes through a list. It compares adjacent items and exchanges those that are out of order. Each pass through the list places the next largest value in its proper place. In essence, each item bubbles up to the location where it belongs.

[Figure 5.7.1](#bubblepass) shows the first pass of a bubble sort. The shaded items are being compared to see if they are out of order. If there are $n$ items in the list, then there are $n-1$ pairs of items that need to be compared on the first pass. It is important to note that once the largest value in the list is part of a pair, it will continually be moved along until the pass is complete.

![Figure 1: Bubble Sort: The First Pass](pictures/searching-and-sorting/bubblepass.png "Figure 5.7.1. Figure 1: Bubble Sort: The First Pass")

At the start of the second pass, the largest value is now in place. There are $n-1$ items left to sort, meaning that there will be $n-2$ pairs. Since each pass places the next largest value in place, the total number of passes necessary will be $n-1$. After completing the $n-1$ passes, the smallest item must be in the correct position with no further processing required. [Listing 5.7.3](#57-the-bubble-sort) shows the complete `bubble_sort` function. It takes the list as a parameter and modifies it by exchanging items as necessary.

The exchange operation, sometimes called a *swap*, is slightly different in Python than in most other programming languages. Typically, swapping two elements in a list requires a temporary variable (an additional memory location). A code fragment such as

```text
temp = a_list[i]
a_list[i] = a_list[j]
a_list[j] = temp
```

will exchange the $i$-th and $j$-th items in the list. Without the temporary storage, one of the values would be overwritten.

In Python, it is possible to perform simultaneous assignment. The statement `a, b = b, a` will result in two assignment statements being done at the same time (see [Figure 5.7.2](#swap)). Using simultaneous assignment, the exchange operation can be done in one statement.

Lines 5–7 in [Listing 5.7.3](#57-the-bubble-sort) perform the exchange of the $i$ and $(i+1)$-th items using the three-step procedure described earlier. Note that we could also have used the simultaneous assignment to swap the items.

![Figure 2: Exchanging Two Values in Python](pictures/searching-and-sorting/swap.png "Figure 5.7.2. Figure 2: Exchanging Two Values in Python")

The following activecode example shows the complete `bubble_sort` function working on the list shown above.

```python title="Listing 5.7.3."
def bubble_sort(a_list):
    for i in range(len(a_list) - 1, 0, -1):
        for j in range(i):
            if a_list[j] > a_list[j + 1]:
                temp = a_list[j]
                a_list[j] = a_list[j + 1]
                a_list[j + 1] = temp


a_list = [54, 26, 93, 17, 77, 31, 44, 55, 20]
bubble_sort(a_list)
print(a_list)
```

The following animation shows `bubble_sort` in action.

To analyze the bubble sort, we should note that regardless of how the items are arranged in the initial list, $n - 1$ passes will be made to sort a list of size $n$. [Table 5.7.4](#57-the-bubble-sort) shows the number of comparisons for each pass. The total number of comparisons is the sum of the first $n - 1$ integers. Recall that the sum of the first $n$ integers is $\frac{1}{2}n^{2} + \frac{1}{2}n$. The sum of the first $n - 1$ integers is $\frac{1}{2}n^{2} + \frac{1}{2}n - n$, which is $\frac{1}{2}n^{2} - \frac{1}{2}n$. This is still $O(n^{2})$ comparisons. In the best case, if the list is already ordered, no exchanges will be made. However, in the worst case, every comparison will cause an exchange. On average, we exchange half of the time.

**Table 5.7.4.** Table 1: Comparisons for Each Pass of Bubble Sort

| **Pass** | **Comparisons** |
| --- | --- |
| 1 | $n-1$ |
| 2 | $n-2$ |
| 3 | $n-3$ |
| … | … |
| $n-1$ | $1$ |

A bubble sort is often considered the most inefficient sorting method since it must exchange items before the final location is known. These “wasted” exchange operations are very costly. However, because the bubble sort makes passes through the entire unsorted portion of the list, it has the capability to do something most sorting algorithms cannot. In particular, if during a pass there are no exchanges, then we know that the list must be sorted. A bubble sort can be modified to stop early if it finds that the list has become sorted. This means that for lists that require just a few passes, a bubble sort may have an advantage in that it will recognize the sorted list and stop. [Listing 5.7.5](#57-the-bubble-sort) shows this modification, which is often referred to as the **short bubble**.

```python title="Listing 5.7.5."
def bubble_sort_short(a_list):
    for i in range(len(a_list) - 1, 0, -1):
        exchanges = False
        for j in range(i):
            if a_list[j] > a_list[j + 1]:
                exchanges = True
                a_list[j], a_list[j + 1] = a_list[j + 1], a_list[j]
        if not exchanges:
            break


a_list = [20, 30, 40, 90, 50, 60, 70, 80, 100, 110]
bubble_sort_short(a_list)
print(a_list)
```

### Self Check

**1.** Q-4: Suppose you have the following list of numbers to sort:\
\[19, 1, 9, 7, 3, 10, 13, 15, 8, 12\] which list represents the partially sorted list after three complete passes of bubble sort?

- A. \[1, 9, 19, 7, 3, 10, 13, 15, 8, 12\]
- B. \[1, 3, 7, 9, 10, 8, 12, 13, 15, 19\]
- C. \[1, 7, 3, 9, 10, 13, 8, 12, 15, 19\]
- D. \[1, 9, 19, 7, 3, 10, 13, 15, 8, 12\]

> [!NOTE] Answer
> The right answer: B.
>
> - A. This answer represents three swaps. A pass means that you continue swapping all the way to the end of the list.
> - B. Very Good
> - C. A bubble sort contines to swap numbers up to index position passnum. But remember that passnum starts at the length of the list - 1.
> - D. You have been doing an insertion sort, not a bubble sort.

## 5.8 The Selection Sort

The **selection sort** improves on the bubble sort by making only one exchange for every pass through the list. In order to do this, a selection sort looks for the largest value as it makes a pass and, after completing the pass, places it in the proper location. As with a bubble sort, after the first pass, the largest item is in the correct place. After the second pass, the next largest is in place. This process continues and requires $n - 1$ passes to sort $n$ items, since the final item must be in place after the $(n - 1)$-th pass.

[Figure 5.8.1](#selectionsortnew) shows the entire sorting process for the selection sort. On each pass, the largest remaining item is selected and then placed in its proper location. The first pass places 93, the second pass places 77, the third places 55, and so on. The function is shown in [Listing 5.8.2](#58-the-selection-sort).

![Figure 3: Selection Sort: Complete](pictures/searching-and-sorting/selectionsortnew.png "Figure 5.8.1. Figure 3: Selection Sort: Complete")

```python title="Listing 5.8.2."
def selection_sort(a_list):
    for i in range(len(a_list)):
        mx_idx = 0
        for j in range(len(a_list) - i):
            if a_list[j] > a_list[mx_idx]:
                mx_idx = j
        if mx_idx != len(a_list) - i - 1:
            new_end = len(a_list) - i - 1
            a_list[mx_idx], a_list[new_end] = a_list[new_end], a_list[mx_idx]

a_list = [54, 26, 93, 17, 77, 31, 44, 55, 20]
selection_sort(a_list)
print(a_list)
```

You may see that the selection sort makes the same number of comparisons as the bubble sort and is therefore also $O(n^{2})$. However, due to the reduction in the number of exchanges, the selection sort typically executes faster in benchmark studies. In fact, for our list, the bubble sort makes 20 exchanges, while the selection sort makes only 8.

### Self Check

**1.** Q-3: Suppose you have the following list of numbers to sort: \[11, 7, 12, 14, 19, 1, 6, 18, 8, 20\] which list represents the partially sorted list after three complete passes of selection sort?

- A. \[7, 11, 12, 1, 6, 14, 8, 18, 19, 20\]
- B. \[7, 11, 12, 14, 19, 1, 6, 18, 8, 20\]
- C. \[11, 7, 12, 14, 1, 6, 8, 18, 19, 20\]
- D. \[11, 7, 12, 14, 8, 1, 6, 18, 19, 20\]

> [!NOTE] Answer
> The right answer: D.
>
> - A. Selection sort is similar to bubble sort (which you appear to have done) but uses fewer swaps
> - B. This looks like an insertion sort.
> - C. This one looks similar to the correct answer but instead of swapping the numbers have been shifted to the left to make room for the correct numbers.
> - D. Selection sort improves upon bubble sort by making fewer swaps.

## 5.9 The Insertion Sort

The **insertion sort**, although still $O(n^{2})$, works in a slightly different way. It always maintains a sorted sublist in the lower positions of the list. Each new item is then inserted back into the previous sublist such that the sorted sublist is one item larger. [Figure 5.9.1](#insertionsort) shows the insertion sorting process. The shaded items represent the ordered sublists as the algorithm makes each pass.

![Figure 4: Insertion Sort: Complete](pictures/searching-and-sorting/insertionsort.png "Figure 5.9.1. Figure 4: Insertion Sort: Complete")

We begin by assuming that a list with one item (position $0$) is already sorted. On each pass, one for each item 1 through $n-1$, the current item is checked against those in the already sorted sublist. As we look back into the already sorted sublist, we shift those items that are greater to the right. When we reach a smaller item or the end of the sublist, the current item can be inserted.

[Figure 5.9.2](#insertionpass) shows the fifth pass in detail. At this point in the algorithm, here is a sorted sublist of five items: 17, 26, 54, 77, and 93. We want to insert 31 back into the already sorted items. The first comparison against 93 causes 93 to be shifted to the right. 77 and 54 are also shifted. When the item 26 is encountered, the shifting process stops and 31 is placed in the open position. Now we have a sorted sublist of six items.

![Figure 5: Insertion Sort: Fifth Pass of the Sort](pictures/searching-and-sorting/insertionpass.png "Figure 5.9.2. Figure 5: Insertion Sort: Fifth Pass of the Sort")

The implementation of `insertion_sort` ([Listing 5.9.3](#59-the-insertion-sort)) shows that there are again $n-1$ passes to sort $n$ items. The iteration starts at position 1 and moves through position $n-1$, as these are the items that need to be inserted back into the sorted sublists. Line 8 performs the shift operation that moves a value up one position in the list, making room behind it for the insertion. Remember that this is not a complete exchange as was performed in the previous algorithms.

The maximum number of comparisons for an insertion sort is the sum of the first $n-1$ integers. Again, this is $O(n^{2})$. However, in the best case, only one comparison needs to be done on each pass. This would be the case for an already sorted list.

One note about shifting versus exchanging is also important. In general, a shift operation requires approximately a third of the processing work of an exchange since only one assignment is performed. In benchmark studies, insertion sort will show very good performance.

```python title="Listing 5.9.3."
def insertion_sort(a_list):
    for i in range(1, len(a_list)):
        cur_val = a_list[i]
        cur_pos = i

        while cur_pos > 0 and a_list[cur_pos - 1] > cur_val:
            a_list[cur_pos] = a_list[cur_pos - 1]
            cur_pos = cur_pos - 1
        a_list[cur_pos] = cur_val


a_list = [54, 26, 93, 17, 77, 31, 44, 55, 20]
insertion_sort(a_list)
print(a_list)
```

### Self Check

**1.** Q-3: Suppose you have the following list of numbers to sort:

\[15, 5, 4, 18, 12, 19, 14, 10, 8, 20\] which list represents the partially sorted list after three complete passes of insertion sort?

- A. \[4, 5, 12, 15, 14, 10, 8, 18, 19, 20\]
- B. \[15, 5, 4, 10, 12, 8, 14, 18, 19, 20\]
- C. \[4, 5, 15, 18, 12, 19, 14, 10, 8, 20\]
- D. \[15, 5, 4, 18, 12, 19, 14, 8, 10, 20\]

> [!NOTE] Answer
> The right answer: C.
>
> - A. This is a bubble sort.
> - B. This is the result of selection sort.
> - C. Insertion sort works at the start of the list. Each pass produces a longer sorted list.
> - D. Insertion sort works on the front of the list not the end.

## 5.10 The Shell Sort

The **Shell sort**, sometimes called the *diminishing increment sort*, improves on the insertion sort by breaking the original list into a number of smaller sublists, each of which is sorted using an insertion sort. The unique way that these sublists are chosen is the key to the Shell sort. Instead of breaking the list into sublists of contiguous items, the Shell sort uses an increment $i$, sometimes called the **gap**, to create a sublist by choosing all items that are $i$ items apart.

This can be seen in [Figure 5.10.1](#shellsorta). This list has nine items. If we use an increment of three, there are three sublists, each of which can be sorted by an insertion sort. After completing these sorts, we get the list shown in [Figure 5.10.2](#shellsortb). Although the list shown in [Figure 5.10.2](#shellsortb) is not completely sorted, something very interesting has happened. By sorting the sublists, we have moved the items closer to where they actually belong.

![Figure 6: A Shell Sort with Increments of Three](pictures/searching-and-sorting/shellsortA.png "Figure 5.10.1. Figure 6: A Shell Sort with Increments of Three")

![Figure 7: A Shell Sort after Sorting Each Sublist](pictures/searching-and-sorting/shellsortB.png "Figure 5.10.2. Figure 7: A Shell Sort after Sorting Each Sublist")

[Figure 5.10.3](#shellsortc) shows a final insertion sort using an increment of one (in other words, a standard insertion sort). Note that by performing the earlier sublist sorts, we have now reduced the total number of shifting operations necessary to put the list in its final order. For this case, we need only four more shifts to complete the process.

![Figure 8: ShellSort: A Final Insertion Sort with Increment of 1](pictures/searching-and-sorting/shellsortC.png "Figure 5.10.3. Figure 8: ShellSort: A Final Insertion Sort with Increment of 1")

![Figure 9: Initial Sublists for a Shell Sort](pictures/searching-and-sorting/shellsortD.png "Figure 5.10.4. Figure 9: Initial Sublists for a Shell Sort")

We said earlier that the way in which the increments are chosen is the unique feature of the Shell sort. The function shown in [Listing 5.10.5](#510-the-shell-sort) uses a different set of increments. In this case, we begin with $\frac {n}{2}$ sublists. On the next pass, $\frac {n}{4}$ sublists are sorted. Eventually, a single list is sorted with the basic insertion sort. [Figure 5.10.4](#shellsortd) shows the first sublists for our example using this increment.

The following invocation of the `shell_sort` function shows the partially sorted lists after each increment, with the final sort being an insertion sort with an increment of one.

```python title="Listing 5.10.5."
def shell_sort(a_list):
    sublist_count = len(a_list) // 2
    while sublist_count > 0:
        for pos_start in range(sublist_count):
            gap_insertion_sort(a_list, pos_start, sublist_count)
        print("After increments of size", sublist_count, "the list is", a_list)
        sublist_count = sublist_count // 2


def gap_insertion_sort(a_list, start, gap):
    for i in range(start + gap, len(a_list), gap):
        cur_val = a_list[i]
        cur_pos = i
        while cur_pos >= gap and a_list[cur_pos - gap] > cur_val:
            a_list[cur_pos] = a_list[cur_pos - gap]
            cur_pos = cur_pos - gap
        a_list[cur_pos] = cur_val


a_list = [54, 26, 93, 17, 77, 31, 44, 55, 20]
shell_sort(a_list)
print(a_list)
```

At first glance you may think that a Shell sort cannot be better than an insertion sort since it does a complete insertion sort as the last step. It turns out, however, that this final insertion sort does not need to do very many comparisons (or shifts) since the list has been presorted by earlier incremental insertion sorts, as described above. In other words, each pass produces a list that is “more sorted” than the previous one. This makes the final pass very efficient.

Although a general analysis of the Shell sort is well beyond the scope of this text, we can say that it tends to fall somewhere between $O(n)$ and $O(n^{2})$, based on the behavior described above. For the increments shown in [Listing 5.10.5](#510-the-shell-sort), the performance is $O(n^{2})$. By changing the increment, for example using $2^{k}-1$ (1, 3, 7, 15, 31, and so on), a Shell sort can perform at $O(n^{\frac {3}{2}})$.

### Self Check

**1.** Q-3: Given the following list of numbers: \[5, 16, 20, 12, 3, 8, 9, 17, 19, 7\] Which answer illustrates the contents of the list after all swapping is complete for a gap size of 3?

- A. \[5, 3, 8, 7, 16, 19, 9, 17, 20, 12\]
- B. \[3, 7, 5, 8, 9, 12, 19, 16, 20, 17\]
- C. \[3, 5, 7, 8, 9, 12, 16, 17, 19, 20\]
- D. \[5, 16, 20, 3, 8, 12, 9, 17, 20, 7\]

> [!NOTE] Answer
> The right answer: A.
>
> - A. Each group of numbers represented by index positions 3 apart are sorted correctly.
> - B. This solution is for a gap size of two.
> - C. This is list completely sorted, you have gone too far.
> - D. The gap size of three indicates that the group represented by every third number e.g. 0, 3, 6, 9 and 1, 4, 7 and 2, 5, 8 are sorted not groups of 3.

## 5.11 The Merge Sort

We now turn our attention to using a divide and conquer strategy as a way to improve the performance of sorting algorithms. The first algorithm we will study is the **merge sort**. Merge sort is a recursive algorithm that continually splits a list in half. If the list is empty or has one item, it is sorted by definition (the base case). If the list has more than one item, we split the list and recursively invoke a merge sort on both halves. Once the two halves are sorted, the fundamental operation, called a **merge**, is performed. Merging is the process of taking two smaller sorted lists and combining them together into a single sorted new list. [Figure 5.11.1](#mergesorta) shows our familiar example list as it is being split by `merge_sort`. [Figure 5.11.2](#mergesortb) shows the simple lists, now sorted, as they are merged back together.

![Figure 10: Splitting the List in a Merge Sort](pictures/searching-and-sorting/mergesortA.png "Figure 5.11.1. Figure 10: Splitting the List in a Merge Sort")

![Figure 11: Lists as They Are Merged Together](pictures/searching-and-sorting/mergesortB.png "Figure 5.11.2. Figure 11: Lists as They Are Merged Together")

The `merge_sort` function shown in [Listing 5.11.3](#511-the-merge-sort) begins by asking the base case question. If the length of the list is less than or equal to one, then we already have a sorted list and no more processing is necessary. If, on the other hand, the length is greater than one, then we use the Python `slice` operation to extract the left and right halves. It is important to note that the list may not have an even number of items. That does not matter, as the lengths will differ by at most one.

```python title="Listing 5.11.3."
def merge_sort(a_list):
    print("Splitting", a_list)
    if len(a_list) > 1:
        mid = len(a_list) // 2
        left_half = a_list[:mid]
        right_half = a_list[mid:]

        merge_sort(left_half)
        merge_sort(right_half)

        i, j, k = 0, 0, 0
        while i < len(left_half) and j < len(right_half):
            if left_half[i] <= right_half[j]:
                a_list[k] = left_half[i]
                i = i + 1
            else:
                a_list[k] = right_half[j]
                j = j + 1
            k = k + 1

        while i < len(left_half):
            a_list[k] = left_half[i]
            i = i + 1
            k = k + 1

        while j < len(right_half):
            a_list[k] = right_half[j]
            j = j + 1
            k = k + 1
    print("Merging", a_list)


a_list = [54, 26, 93, 17, 77, 31, 44, 55, 20]
merge_sort(a_list)
print(a_list)
```

Once the `merge_sort` function is invoked on the left half and the right half (lines 8–9), it is assumed they are sorted. The rest of the function (lines 11–29) is responsible for merging the two smaller sorted lists into a larger sorted list. Notice that the merge operation places the items back into the original list (`a_list`) one at a time by repeatedly taking the smallest item from the sorted lists. Note that the condition in line 13 (`left_half[i] <= right_half[j]`) ensures that the algorithm is stable. A **stable algorithm** maintains the order of duplicate items in a list and is preferred in most cases.

The `merge_sort` function has been augmented with a `print` statement (line 2) to show the contents of the list being sorted at the start of each invocation. There is also a `print` statement (line 30) to show the merging process. The transcript shows the result of executing the function on our example list. Note that the list with 44, 55, and 20 will not divide evenly. The first split gives `[44]` and the second gives `[55, 20]`. It is easy to see how the splitting process eventually yields a list that can be immediately merged with other sorted lists.

In order to analyze the `merge_sort` function, we need to consider the two distinct processes that make up its implementation. First, the list is split into halves. We already computed (in a binary search) that we can divide a list in half $\log{n}$ times where $n$ is the length of the list. The second process is the merge. Each item in the list will eventually be processed and placed on the sorted list. So the merge operation which results in a list of size $n$ requires $n$ operations. The result of this analysis is that $\log{n}$ splits, each of which costs $n$ for a total of $n\log{n}$ operations. A merge sort is an $O(n\log{n})$ algorithm.

Recall that the slicing operator is $O(k)$ where $k$ is the size of the slice. In order to guarantee that `merge_sort` will be $O(n\log n)$ we will need to remove the slice operator. Again, this is possible if we simply pass the starting and ending indices along with the list when we make the recursive call. We leave this as an exercise.

It is important to notice that the `merge_sort` function requires extra space to hold the two halves as they are extracted with the slicing operations. This additional space can be a critical factor if the list is large and can make this sort problematic when working on large data sets.

### Self Check

**1.** Q-3: Given the following list of numbers:\
\[21, 1, 26, 45, 29, 28, 2, 9, 16, 49, 39, 27, 43, 34, 46, 40\]\
which answer illustrates the list to be sorted after 3 recursive calls to mergesort?

- A. \[16, 49, 39, 27, 43, 34, 46, 40\]
- B. \[21,1\]
- C. \[21, 1, 26, 45\]
- D. \[21\]

> [!NOTE] Answer
> The right answer: B.
>
> - A. This is the second half of the list.
> - B. Yes, mergesort will continue to recursively move toward the beginning of the list until it hits a base case.
> - C. Remember mergesort doesn't work on the right half of the list until the left half is completely sorted.
> - D. This is the list after 4 recursive calls

**2.** Q-4: Given the following list of numbers:\
\[21, 1, 26, 45, 29, 28, 2, 9, 16, 49, 39, 27, 43, 34, 46, 40\]\
which answer illustrates the first two lists to be merged?

- A. \[21, 1\] and \[26, 45\]
- B. \[\[1, 2, 9, 21, 26, 28, 29, 45\] and \[16, 27, 34, 39, 40, 43, 46, 49\]
- C. \[21\] and \[1\]
- D. \[9\] and \[16\]

> [!NOTE] Answer
> The right answer: C.
>
> - A. The first two lists merged will be base case lists, we have not yet reached a base case.
> - B. These will be the last two lists merged
> - C. The lists \[21\] and \[1\] are the first two base cases encountered by mergesort and will therefore be the first two lists merged.
> - D. Although 9 and 16 are next to each other they are in different halves of the list starting with the first split.

## 5.12 The Quicksort

The **quicksort** uses divide and conquer to gain the same advantages as the merge sort, while not using additional storage. As a trade-off, however, it is possible that the list may not be divided in half. When this happens, we will see that performance is diminished.

A quicksort first selects a value, which is called the **pivot value**. Although there are many different ways to choose the pivot value, we will simply use the first item in the list. The role of the pivot value is to assist with splitting the list. The actual position where the pivot value belongs in the final sorted list, commonly called the **split point**, will be used to divide the list for subsequent calls to the quicksort.

[Figure 5.12.1](#firstsplit) shows that 54 will serve as our first pivot value. Since we have looked at this example a few times already, we know that 54 will eventually end up in the position currently holding 31. The **partition** process will happen next. It will find the split point and at the same time move other items to the appropriate side of the list, either less than or greater than the pivot value.

![Figure 12: The First Pivot Value for a Quicksort](pictures/searching-and-sorting/firstsplit.png "Figure 5.12.1. Figure 12: The First Pivot Value for a Quicksort")

Partitioning begins by locating two position markers (let's call them `left_mark` and `right_mark`) at the beginning and end of the remaining items in the list (positions 1 and 8 in [Figure 5.12.2](#partitiona)). The goal of the partition process is to move items that are on the wrong side with respect to the pivot value while also converging on the split point. [Figure 5.12.2](#partitiona) shows this process as we locate the position of 54.

![Figure 13: Finding the Split Point for 54](pictures/searching-and-sorting/partitionA.png "Figure 5.12.2. Figure 13: Finding the Split Point for 54")

We begin by incrementing `left_mark` until we locate a value that is greater than the pivot value. We then decrement `right_mark` until we find a value that is less than the pivot value. At this point we have discovered two items that are out of place with respect to the eventual split point. For our example, this occurs at 93 and 20. Now we can exchange these two items and then repeat the process again.

At the point where `right_mark` becomes less than `left_mark`, we stop. The position of `right_mark` is now the split point. The pivot value can be exchanged with the contents of the split point and the pivot value is now in place ([Figure 5.12.3](#partitionb)). In addition, all the items to the left of the split point are less than the pivot value, and all the items to the right of the split point are greater than the pivot value. The list can now be divided at the split point and the quicksort can be invoked recursively on the two halves.

![Figure 14: Completing the Partition Process to Find the Split Point for 54](pictures/searching-and-sorting/partitionB.png "Figure 5.12.3. Figure 14: Completing the Partition Process to Find the Split Point for 54")

The `quick_sort` function shown in [Listing 5.12.4](#512-the-quicksort) invokes a recursive function, `quick_sort_helper`. `quick_sort_helper` begins with the same base case as the merge sort. If the length of the list is less than or equal to one, it is already sorted. If it is greater, then it can be partitioned and recursively sorted. The `partition` function implements the process described earlier.

```python title="Listing 5.12.4."
def quick_sort(a_list):
    quick_sort_helper(a_list, 0, len(a_list) - 1)


def quick_sort_helper(a_list, first, last):
    if first < last:
        split = partition(a_list, first, last)
        quick_sort_helper(a_list, first, split - 1)
        quick_sort_helper(a_list, split + 1, last)


def partition(a_list, first, last):
    pivot_val = a_list[first]
    left_mark = first + 1
    right_mark = last
    done = False

    while not done:
        while left_mark <= right_mark and a_list[left_mark] <= pivot_val:
            left_mark = left_mark + 1
        while left_mark <= right_mark and a_list[right_mark] >= pivot_val:
            right_mark = right_mark - 1
        if right_mark < left_mark:
            done = True
        else:
            a_list[left_mark], a_list[right_mark] = (
                a_list[right_mark],
                a_list[left_mark],
            )
    a_list[first], a_list[right_mark] = a_list[right_mark], a_list[first]

    return right_mark


a_list = [54, 26, 93, 17, 77, 31, 44, 55, 20]
quick_sort(a_list)
print(a_list)
```

To analyze the `quick_sort` function, note that for a list of length $n$, if the partition always occurs in the middle of the list, there will again be $\log{n}$ divisions. In order to find the split point, each of the $n$ items needs to be checked against the pivot value. The result is $n\log{n}$. In addition, there is no need for additional memory as in the merge sort process.

Unfortunately, in the worst case, the split points may not be in the middle and can be very skewed to the left or the right, leaving a very uneven division. In this case, sorting a list of $n$ items divides into sorting a list of 0 items and a list of $n - 1$ items. Then sorting a list of $n - 1$ divides into a list of size 0 and a list of size $n - 2$, and so on. The result is an $O(n^{2})$ sort with all of the overhead that recursion requires.

We mentioned earlier that there are different ways to choose the pivot value. In particular, we can attempt to alleviate some of the potential for an uneven division by using a technique called **median of three**. To choose the pivot value, we will consider the first, the middle, and the last element in the list. In our example, those are 54, 77, and 20. Now pick the median value, in our case 54, and use it for the pivot value (of course, that was the pivot value we used originally). The idea is that in the case where the first item in the list does not belong toward the middle of the list, the median of three will choose a better “middle” value. This will be particularly useful when the original list is somewhat sorted to begin with. We leave the implementation of this pivot value selection as an exercise.

### Self Check

**1.** Q-3: Given the following list of numbers \[14, 17, 13, 15, 19, 10, 3, 16, 9, 12\] which answer shows the contents of the list after the second partitioning according to the quicksort algorithm?

- A. \[9, 3, 10, 13, 12\]
- B. \[9, 3, 10, 13, 12, 14\]
- C. \[9, 3, 10, 13, 12, 14, 17, 16, 15, 19\]
- D. \[9, 3, 10, 13, 12, 14, 19, 16, 15, 17\]

> [!NOTE] Answer
> The right answer: D.
>
> - A. It's important to remember that quicksort works on the entire list and sorts it in place.
> - B. Remember quicksort works on the entire list and sorts it in place.
> - C. The first partitioning works on the entire list, and the second partitioning works on the left partition not the right.
> - D. The first partitioning works on the entire list, and the second partitioning works on the left partition.

**2.** Q-4: Given the following list of numbers \[1, 20, 11, 5, 2, 9, 16, 14, 13, 19\] what would be the first pivot value using the median of 3 method?

- A. 1
- B. 9
- C. 16
- D. 19

> [!NOTE] Answer
> The right answer: B.
>
> - A. The three numbers used in selecting the pivot are 1, 9, 19. 1 is not the median, and would be a very bad choice for the pivot since it is the smallest number in the list.
> - B. Good job.
> - C. although 16 would be the median of 1, 16, 19 the middle is at len(list) // 2.
> - D. the three numbers used in selecting the pivot are 1, 9, 19. 9 is the median. 19 would be a bad choice since it is almost the largest.

**3.** Q-5: Which of the following sort algorithms are guaranteed to be O(n log n) even in the worst case?

- A. Shell Sort
- B. Quick Sort
- C. Merge Sort
- D. Insertion Sort

> [!NOTE] Answer
> The right answer: C.
>
> - A. Shell sort is about \`\`n^1.5\`\`
> - B. Quicksort can be O(n log n), but if the pivot points are not well chosen and the list is just so, it can be O(n^2).
> - C. Merge Sort is the only guaranteed O(n log n) even in the worst case. The cost is that merge sort uses more memory.
> - D. Insertion sort is \`\`O(n^2)\`\`

## 5.13 Summary

- A sequential search is $O(n)$ for ordered and unordered lists.
- A binary search of an ordered list is $O(\log{n})$ in the worst case.
- Hash tables can provide constant time searching.
- A bubble sort, a selection sort, and an insertion sort are $O(n^{2})$ algorithms.
- A Shell sort improves on the insertion sort by sorting incremental sublists. It falls between $O(n)$ and $O(n^{2})$.
- A merge sort is $O(n \log{n})$, but requires additional space for the merging process.
- A quicksort is $O(n \log{n})$, but may degrade to $O(n^{2})$ if the split points are not near the middle of the list. It does not require additional space.

## 5.14 Key Terms

**Table 5.14.1.**

|  |  |  |
| --- | --- | --- |
| binary search | insertion sort | pivot value |
| bubble sort | linear probing | quadratic probing |
| chaining | load factor | quicksort |
| clustering | map | rehashing |
| collision | median of three | selection sort |
| collision resolution | merge | sequential search |
| folding method | merge sort | Shell sort |
| gap | mid-square method | short bubble |
| hash function | open addressing | slot |
| hash table | partition | split point |
| hashing | perfect hash function | stable algorithm |
