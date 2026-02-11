const year = prompt("Enter a year:");
const yearNum = Number(year);

// Check if leap year
if ((yearNum % 400 === 0) || (yearNum % 4 === 0 && yearNum % 100 !== 0)) {
  alert(yearNum + " is a leap year.");
} else {
  alert(yearNum + " is not a leap year.");
}
