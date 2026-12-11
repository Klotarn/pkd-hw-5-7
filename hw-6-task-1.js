// AI-POLICY:START
//  L1 - generative AI has been used as support, but no AI output is included in the submission
//     Tools/functions used (list): ChatGPT
//     Purpose (select all that apply): Understanding
//     Brief description (2-5 sentences):  What did you use AI for, specifically? How have you yourself reviewed/verified the result?
//      Oscar used ChatGPT to explain the recurrance relations web page in simpler terms to get a better initial understanding.
// AI-POLICY:END

// The function to analyse:

/**
 * Compute the palindrome distance of a word represented as a list of
 * one-character strings.
 * @param {List(Char)} lst - A list of one-character strings, representing
 *                           a word
 * @returns The palindrome distance of the represented word, as a number
 *          between 0 (a palindrome) and n-1, where n is length(lst)
 */
function palindrome_distance(lst) {
    // Variant: length(lst)
    if (is_null(lst)) {
        return 0;
    } else if (is_null(tail(lst))) {
        return 0;
    } else if (head(lst) === last(lst)) {
        return palindrome_distance(tail(drop_last(lst)));
    } else {
        const pd1 = 1 + palindrome_distance(drop_last(lst));
        const pd2 = 1 + palindrome_distance(tail(lst));
        return math_min(pd1, pd2);
    }
}

// Helper function to return the last element of list lst;
// has linear running time.
function last(lst) { // Variant: length(lst)
    return is_null(tail(lst)) ? head(lst) : last(tail(lst));
}

// Helper function to return the list lst without the last element;
// has linear running time.
function drop_last(lst) { // Variant: length(lst)
    return is_null(tail(lst)) ? null
         : pair(head(lst), drop_last(tail(lst)));
}

/*
    Where n is the length of the list.
### The recurrence relation for the worst-case running time is as follows:
    T(n) = 2T(n-1) + n if n > 1 and 1 if n <= 1

### This is how we derived it:
    The base cases take constant time.

    In the worst case, two recursive calls each reduce the
    list by one element, giving us 2T(n-1).

    The helper functions last(lst) and drop_last(lst) take
    linear time. All other non-recursive operations take
    constant time.

    T(n) = 2T(n-1) + c1*n + c2

    Simplifying the polynomial coefficients gives us:
    T(n) = 2T(n-1) + n

### Its order of growth (in simplified form) is:
    O(n2^n)

### This is how we solved it:
    We use the Muster theorem since the problem size decreases using subtraction.
    Muster theorem, a = 2, b = 1, d = 1, using a > 1 case.

    O(n^d * a^(n/b))
    = O(n^1 * 2^(n/1))
    = O(n2^n)
*/
