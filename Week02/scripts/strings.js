var output = document.querySelector("p");
output.textContent = 10;
/* STEP 1: Creating Strings */
var step1 = "Hello! How are you?";
output.textContent = step1;

// Note - whether you use 'single' or "double" quotes is a personal preference - try to be consistent

/* STEP 2: Escaping Characters */
// var step2 = 'It's raining outside.';
// var step2 = "It's raining outside.";
var step2 = 'It\'s raining outside.';
output.textContent = step2;

/* STEP 3: Concatenation */
output.textContent = step1 + " " + step2 + 22 + 25;

/* STEP 4: Numbers and Strings */
output.textContent = 20 + 25;
// numbers can be converted to strings
output.textContent = 20 + "25";

// strings can be converted to numbers, too
var step3a = "25";
var step3b = 20;
output.textContent = Number(step3a) + step3b;

// and back again, if we want
output.textContent = String(step3a) + step3b.toString();
