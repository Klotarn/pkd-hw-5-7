// AI-POLICY:START
//  L0 - no generative AI has been used to produce this submission
//  L1 - generative AI has been used as support, but no AI output is included in the submission
//     Tools/functions used (list): [e.g. ChatGPT, Copilot, Claude, IDE assistant, “Rewrite/Generate”, “Summarise”, etc.]
//     Purpose (select all that apply): [Understanding/alternative explanations, Debugging/troubleshooting, Structure/outline, Language review/rewording, Other - specify what]
//     Brief description (2-5 sentences):  What did you use AI for, specifically? How have you yourself reviewed/verified the result?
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
### The recurrence relation for the worst-case running time is as follows:

### This is how we derived it:

### Its order of growth (in simplified form) is:

### This is how we solved it:

*/