// AI-POLICY:START
//  L1 - generative AI has been used as support, but no AI output is included in the submission
//     Tools/functions used (list): ChatGPT
//     Purpose (select all that apply): Busy work
//     Brief description (2-5 sentences):  What did you use AI for, specifically? How have you yourself reviewed/verified the result?
//      Oscar used ChatGPT to put in numbers instead of the placeholders he'd used during coding for the representation of the students.
// AI-POLICY:END

// DATA DEFINITIONS

/**
 * A {Student} is a string.
 * The string represents the student's NIN.
 * All supplied NINs are assumed to be valid.
 */

/**
 * A {Course} is an array containing five elements.
 *
 * Representation convention:
 * Index 0: course code (string).
 * Index 1: course name (string).
 * Index 2: maximum number of students (number).
 * Index 3: accepted students (List<Student>).
 * Index 4: waitlisted students (List<Student>).
 *
 * Invariants:
 * - The maximum number of students is a
 *   non-negative integer.
 * - The number of accepted students cannot
 *   exceed the maximum number of students.
 * - No student appears more than once.
 * - No student appears in both lists.
 * - The waitlist is ordered by application time,
 *   with the earliest applicant first.
 * - If the waitlist is non-empty, the course
 *   must be full.
 */

// DATA TYPE EXAMPLES

// Fictional six-digit identifiers represent NINs
// for the purposes of these examples.

// Valid: A course with available slots.
const course_available = ["1DL201", "Programming", 3,
                          list("990323", "990415"),
                          null];

// Valid: A full course with a waitlist.
const course_full = ["1DL201", "Programming", 2,
                     list("990323", "990415"),
                     list("990527", "990612")];

// Borderline: A course without any students.
const course_empty = ["1DL201", "Programming", 3, null, null];

// Borderline: Exactly enough students to fill the course.
const course_exact = ["1DL201", "Programming", 2,
                      list("990323", "990415"),
                      null];

// Invalid: More accepted students than available slots.
const course_overbooked = ["1DL201", "Programming", 1,
                           list("990323", "990415"),
                           null];

// Invalid: The same student appears in both lists.
const course_duplicate = ["1DL201", "Programming", 1,
                          list("990323"),
                          list("990323")];

// Invalid: Students are waiting despite available slots.
const course_invalid_waitlist = ["1DL201", "Programming", 3,
                                 list("990323"),
                                 list("990415")];

// FUNCTION SPECIFICATION AND IMPLEMENTATION

/**
 * Applies a student to a course.
 * If the course is full, the student is waitlisted.
 * Duplicate applications are ignored.
 *
 * @param {Course} course - the course to apply to
 * @param {Student} student - the applying student
 * @precondition course and student are valid
 * @returns {Course} the updated course
 */
function apply(course, student) {
    const code = course[0];
    const name = course[1];
    const slots = course[2];
    const accepted = course[3];
    const waiting = course[4];

    if (contains_student(accepted, student) ||
        contains_student(waiting, student)) {
        return course;
    } else if (length(accepted) < slots) {
        return [code, name, slots, append(accepted, list(student)), waiting];
    } else {
        return [code, name, slots, accepted, append(waiting, list(student))];
    }
}

/**
 * Withdraws a student's application to a course.
 * If an accepted student withdraws, the first
 * waitlisted student is accepted, if one exists.
 * If the student has not applied, the course
 * remains unchanged.
 *
 * @param {Course} course - the course
 * @param {Student} student - the withdrawing student
 * @precondition course and student are valid
 * @returns {Course} the updated course
 */
function withdraw(course, student) {
    const code = course[0];
    const name = course[1];
    const slots = course[2];
    const accepted = course[3];
    const waiting = course[4];

    if (contains_student(accepted, student)) {
        const new_accepted = filter(x => x !== student, accepted);

        if (is_null(waiting)) {
            return [code, name, slots, new_accepted, waiting];
        } else {
            return [code, name, slots,
                    append(new_accepted, list(head(waiting))),
                    tail(waiting)];
        }
    } else {
        return [code, name, slots, accepted,
                filter(x => x !== student, waiting)];
    }
}

// HELPER FUNCTIONS

// Checks whether a student is present in a list.
function contains_student(students, student) {
    if (is_null(students)) {
        return false;
    } else if (head(students) === student) {
        return true;
    } else {
        return contains_student(tail(students), student);
    }
}

// Checks whether two courses contain equivalent data.
function same_course(c1, c2) {
    return c1[0] === c2[0] &&
           c1[1] === c2[1] &&
           c1[2] === c2[2] &&
           equal(c1[3], c2[3]) &&
           equal(c1[4], c2[4]);
}

// TESTS

// Apply when there is an available slot.
display(same_course(apply(course_available, "990527"),
                    ["1DL201", "Programming", 3,
                     list("990323", "990415", "990527"),
                     null]),
        "Apply 1: Available slot");

// Apply when the course is full.
display(same_course(apply(course_full, "990718"),
                    ["1DL201", "Programming", 2,
                     list("990323", "990415"),
                     list("990527", "990612", "990718")]),
        "Apply 2: Full course");

// Apply when the student is already accepted.
display(same_course(apply(course_full, "990323"), course_full),
        "Apply 3: Duplicate application");

// Apply to an empty course.
display(same_course(apply(course_empty, "990323"),
                    ["1DL201", "Programming", 3, list("990323"), null]),
        "Apply 4: Empty course");

// Apply to a full course with an empty waitlist.
display(same_course(apply(course_exact, "990527"),
                    ["1DL201", "Programming", 2,
                     list("990323", "990415"),
                     list("990527")]),
        "Apply 5: Empty waitlist");

// Apply when the student is already waitlisted.
display(same_course(apply(course_full, "990527"), course_full),
        "Apply 6: Duplicate waitlisted student");

// Withdraw an accepted student with no waitlist.
display(same_course(withdraw(course_available, "990323"),
                    ["1DL201", "Programming", 3, list("990415"), null]),
        "Withdraw 1: No waitlist");

// Withdraw and promote a waitlisted student.
display(same_course(withdraw(course_full, "990323"),
                    ["1DL201", "Programming", 2,
                     list("990415", "990527"),
                     list("990612")]),
        "Withdraw 2: Promote student");

// Withdraw a waitlisted student.
display(same_course(withdraw(course_full, "990527"),
                    ["1DL201", "Programming", 2,
                     list("990323", "990415"),
                     list("990612")]),
        "Withdraw 3: Waitlisted student");

// Withdraw a student who has not applied.
display(same_course(withdraw(course_full, "991209"), course_full),
        "Withdraw 4: Nonexistent application");
