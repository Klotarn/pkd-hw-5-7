// AI-POLICY:START
//  L0 - no generative AI has been used to produce this submission
// AI-POLICY:END

/**
 * Compute the palindrome distance of a word represented as an array of
 * one-character strings.
 * @param {array} arr - An array of letters representing a word.
 * @returns A number between 0 and n-1, where n is the length of arr, for non
 *      empty arrays, or 0 for empty arrays, representing the palindrome distance 
 *      of the word represented by arr.
 *      0 indicates that the word is a palindrome, and n-1 indicates that the
 *      word is as far from being a palindrome as possible.
 */
function palindrome_distance_arr(arr) {
    function helper(low, high) {
        // Variant: high - low + 1
        if (low >= high) {
            return 0;
        } else if (arr[low] === arr[high]) {
            return helper(low + 1, high - 1);
        } else {
            const pd1 = 1 + helper(low, high - 1);
            const pd2 = 1 + helper(low + 1, high);
            return pd1 < pd2 ? pd1 : pd2;
        }
    }

    return helper(0, array_length(arr) - 1);
}

/*
### The recurrence relation for the worst-case running time is as follows:

    T(n) = 1                 if n <= 1
    T(n) = 2T(n - 1) + 1     if n > 1

    Where n is the length of the array segment being considered.

### This is how we derived it:

    The base cases occur when low >= high, meaning that the
    segment contains either zero or one element. These cases
    take constant time.

    If the first and last letters match, only one recursive
    call is made, reducing the problem size by two:
    
    T(n) = T(n - 2) + 1
    
    This branch performs less work than the non-matching
    branch, which makes two recursive calls.

    In the worst case, the first and last letters do not match.
    This results in two recursive calls:

    helper(low, high - 1)
    helper(low + 1, high)

    Both recursive calls reduce the problem size by one,
    giving us 2T(n - 1).

    All operations outside the recursive calls take constant
    time, including array indexing, comparisons, addition, and
    subtraction.

    Therefore, the recurrence becomes:

    T(n) = 2T(n - 1) + c

    We simplify the constant coefficient c to 1, giving us:

    T(n) = 2T(n - 1) + 1

### Its order of growth (in simplified form) is:

    O(2^n)

### This is how we solved it:

    We use the Muster theorem because the problem size
    decreases by subtraction rather than division.

    The general form is:

    T(n) = aT(n - b) + f(n)

    By comparing this with our recurrence, we get:

    a = 2
    b = 1
    f(n) = 1

    Since f(n) = 1 = n^0, we get:

    d = 0

    Since a > 1, we use the first case of the Muster theorem:

    O(n^d * a^(n/b))

    Substituting our values gives us:

    O(n^0 * 2^(n/1))
    = O(1 * 2^n)
    = O(2^n)
*/
