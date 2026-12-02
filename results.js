
// Array containing the names of all students in the class
const names = ["Aaliyah", "Brandon", "Chen", "Daniela", "Elijah", "Fatima", "Gabriel", "Hana", "Isaac", "Jada"];

// Two-dimensional array containing the three test scores for each student.
// Each row corresponds to a student in the names array.
const scores = [
[78, 85, 92],
[45, 52, 38],
[90, 94, 88],
[62, 70, 58],
[33, 41, 47],
[88, 79, 91],
[55, 60, 49],
[71, 68, 75],
[95, 36, 80],
[50, 44, 61]
];

const PASS_MARK = 50; // average needed to pass
const SUPPORT_MARK = 40; // any single test below this needs follow-up

//task 1
// Calculate the average test score for each student.

// Create an empty array to store each student's average.
const averages = [];


// Outer loop: Go through each student in the scores array.
for (let x = 0; x < scores.length; x++ ){

    // Reset the total to zero for each new student.
    let total = 0;

    // Inner loop: Go through each test score belonging to the current student.
    for (let i = 0; i<scores[x].length; i++ ) {

        // Add the current test score to the student's total.
        total += scores[x][i];
    }

    // Calculate the average by dividing the total by the number of tests.
    let avg = total/scores[x].length;

    // Add the calculated average to the averages array.
    averages.push(avg);
}

//task 2
// Assign a letter grade to each student based on their average.

// Create an empty array to store the letter grades.
const grades=[];

// Loop through each student's calculated average.
for (let x = 0; x < averages.length; x++ ){

    // Assign a grade based on the student's average.
    // Conditions are checked from the highest grade to the lowest.

    // Average of 85 or higher receives an A.
    if (averages[x] >= 85){
        grades.push("A");

    // Average of 70 to below 85 receives a B.
    }else if (averages[x] >= 70){
        grades.push("B");

    // Average of 55 to below 70 receives a C.
    }else if (averages[x] >= 55){
        grades.push("C");

    // Average of 40 to below 55 receives a D.
    }else if (averages[x] >= 40){
        grades.push("D");

    // Average below 40 receives an F.
    } else {
        grades.push("F")

    }
}


//task 3
// Count the number of students who passed and failed.

// Initialize both counters to zero.
let passed =0;
let failed =0;

// Loop through each student's average.
for (let x = 0; x < averages.length; x++ ){

    // Check if the student's average meets the required pass mark.
    if(averages[x] >= PASS_MARK){

        // Increase the passed counter by one.
        passed++;
    } else {

        // Increase the failed counter by one.
        failed++;
}

}


//task4
// Identify the students with the highest and lowest averages.

// These variables store student indexes, not their actual averages.
// Initially, assume the first student has both the highest and lowest average.
let high=0;
let low=0;

// Loop through all student averages.
for (let x = 0; x < averages.length; x++ ){

    // Compare the current student's average with the highest average found so far.
    if (averages[x] > averages[high]){

        // Update high with the index of the new highest-scoring student.
        high=x;
    }

    // Compare the current student's average with the lowest average found so far.
    if (averages[x] < averages[low]){

        // Update low with the index of the new lowest-scoring student.
        low=x;
    }
}


//task5
// Calculate the overall class average.

// Initialize a variable to store the sum of all student averages.
let classTotal = 0;

// Loop through each student's average.
for (let x = 0; x < averages.length; x++ ){

    // Add each student's average to the class total.
    classTotal += averages[x];
}

// Divide the class total by the number of students to get the class average.
let classAverage = classTotal/averages.length;

//task6
// Identify students who need additional academic support.
// A student needs support if any individual test score is below SUPPORT_MARK.

// Create an empty array to store the names of students who need support.
const support=[];

// Outer loop: Go through each student.
for (let x = 0; x < scores.length; x++ ){

    // Start checking from the student's first test score.
    let i = 0;

    // Use a while loop to check each test score for the current student.
    while(i<scores[x].length){

        // Check if the current test score is below the support mark.
        if(scores[x][i] < SUPPORT_MARK){

            // Add the student's name to the support array.
            support.push(names[x]);

            // Stop checking this student's remaining scores.
            // This prevents the same student from being added more than once.
            break;
        }

        // Move to the student's next test score.
        i++;
    }
}

//task7
// Generate and display the complete class results report.

// Display the report heading.
console.log("=== CLASS RESULTS REPORT ===");

// Loop through each student to display their individual results.
for (let x = 0; x < names.length; x++) {
    
    // Create a variable to store the student's pass or fail status.
    let status;

    // Determine whether the student passed or failed.
    if (averages[x] >= PASS_MARK) {
        status = "PASS";
    } else {
        status = "FAIL";
    }

    // Display the student's name, average, grade and pass or fail status.
    // toFixed(1) formats the average to one decimal place.
    // Template literals allow variables to be included directly in the output.
    console.log(
        `${names[x]} | Avg: ${averages[x].toFixed(1)} | Grade: ${grades[x]} | ${status}`
    );
}


// Display a separator between individual results and the class summary.
console.log("----------------------------");

// Check if there are any student averages before displaying the class average.
if (averages.length > 0) {
    console.log(`Class average: ${classAverage.toFixed(1)}`);
} else {

    // Display N/A if there are no students.
    console.log("Class average: N/A");
}

// Display the total number of students who passed and failed.
console.log(`Passed: ${passed}   Failed: ${failed}`);

// Check if there are students available to rank.
if (averages.length > 0) {

    // Use the high index from Task 4 to display the top student's name and average.
    console.log(
        `Top student: ${names[high]} (${averages[high].toFixed(1)})`
    );

    // Use the low index from Task 4 to display the lowest-scoring student's name and average.
    console.log(
        `Lowest average: ${names[low]} (${averages[low].toFixed(1)})`
    );

} else {

    // Display a message if there are no students to rank.
    console.log("No students to rank.");
}

// Check if any students were identified as needing additional support.
if (support.length > 0) {

    // Create an empty string to build a list of student names.
    let supportList = "";

    // Loop through the names of students who need support.
    for (let x = 0; x < support.length; x++) {

        // Add a comma and space before every name except the first one.
        // This separates the names without placing a comma at the beginning.
        if (x > 0) {
            supportList += ", ";
        }

        // Add the current student's name to the string.
        supportList += support[x];
    }

    // Display the support mark and the names of students who need support.
    console.log(
        `Needs support (a test below ${SUPPORT_MARK}): ${supportList}`
    );

} else {

    // Display a message if no students require additional support.
    console.log("No students need support.");
}



// bonus1
// Calculate and display the grade distribution.
// This shows how many students received each letter grade.


// Store all possible letter grades in an array.
const gradeLabels = ["A", "B", "C", "D", "F"];

// Store the number of students who received each grade.
// Each position corresponds to the same position in gradeLabels.
// For example, gradeCounts[0] stores the number of A grades.
const gradeCounts = [0, 0, 0, 0, 0];

// Outer loop: Go through each student's assigned grade.
for (let x = 0; x < grades.length; x++) {

    // Inner loop: Compare the student's grade with each possible grade label.
    for (let i = 0; i < gradeLabels.length; i++) {

        // Check if the student's grade matches the current grade label.
        if (grades[x] === gradeLabels[i]) {

            // Increase the counter for the matching grade by one.
            gradeCounts[i]++;

            // Stop searching because the matching grade has been found.
            break;
        }
    }
}


// Display the grade distribution heading.
// \n creates a new line before the heading.
console.log("\n=== GRADE DISTRIBUTION ===");

// Loop through each grade label and display its corresponding count.
for (let x = 0; x < gradeLabels.length; x++) {

    console.log(`${gradeLabels[x]}: ${gradeCounts[x]}`);
}

//bonus2
// Rank all students from the highest average to the lowest average.
// This section uses the Bubble Sort algorithm.


// Create an empty array to store student indexes.
// Sorting indexes allows the original names and averages arrays to remain unchanged.
const rankings = [];

// Store each student's index

// Loop through all students and add their indexes to the rankings array.
// For 10 students, the indexes will be 0 through 9.
for (let i = 0; i < names.length; i++) {
    rankings.push(i);
}

// Sort students from highest to lowest average

// Outer loop: Controls the number of sorting passes required.
for (let x = 0; x < rankings.length - 1; x++) {

    // Inner loop: Compare two neighbouring students during each pass.
    // The - x prevents checking positions that have already been sorted.
    for (let i = 0; i < rankings.length - 1 - x; i++) {

        // Compare the averages of two neighbouring students.
        // If the student on the left has a lower average, swap their positions.
        // This places students with higher averages before those with lower averages.
        if (averages[rankings[i]] < averages[rankings[i + 1]]) {

            // Swap the positions of the students

            // Temporarily store the index of the first student.
            let temp = rankings[i];

            // Move the second student's index into the first student's position.
            rankings[i] = rankings[i + 1];

            // Move the original first student's index into the second position.
            rankings[i + 1] = temp;
        }
    }
}


// Display student rankings

// Display the student rankings heading.
console.log("\n=== STUDENT RANKINGS ===");

// Loop through the sorted rankings array.
for (let x = 0; x < rankings.length; x++) {

    // Retrieve the student's original index from the rankings array.
    // This index is used to access the correct student name and average.
    let index = rankings[x];

    // Display the student's ranking position, name and average.
    // x + 1 ensures the ranking starts at 1 instead of 0.
    // toFixed(1) displays the average to one decimal place.
    console.log(
        `${x + 1}. ${names[index]} - ${averages[index].toFixed(1)}`
    );
}
