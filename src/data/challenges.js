export const challenges = [
  {
    id: 1,
    title: "Fix the Syntax Error",
    description: "This code attempts to calculate the sum of an array but has a syntax error that prevents it from running.",
    initialCode: `function calculateSum(arr) {
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  
  return total;
}`,
    hint: "Check the closing braces for the loop and function.",
    validator: (code) => {
      try {
        // Create the function from the string
        // We wrap it in parenthesis to make it an expression or just eval it
        // safer way for this specific context:
        // We expect 'function calculateSum(arr) { ... }'
        // We can create a new function body by stripping the wrapper or just evaling it

        // Let's use a simpler approach: indirect eval to define it, then call it
        const checkFn = new Function(`
          ${code}
          try {
            if (typeof calculateSum !== 'function') return false;
            return calculateSum([1, 2, 3, 4]) === 10 && calculateSum([10, -2]) === 8;
          } catch(e) { return false; }
        `);

        return checkFn();
      } catch (e) {
        return false;
      }
    }
  },
  {
    id: 2,
    title: "Logic Bug in Condition",
    description: "This function checks if a number is even, but returns the wrong result for some inputs.",
    initialCode: `function isEven(num) {
  if (num % 2 = 0) {
    return true;
  } else {
    return false;
  }
}`,
    hint: "Look at the equality operator used in the if condition.",
    validator: (code) => {
      try {
        const checkFn = new Function(`
          ${code}
          try {
             if (typeof isEven !== 'function') return false;
             return isEven(2) === true && isEven(3) === false && isEven(0) === true;
          } catch(e) { return false; }
        `);
        return checkFn();
      } catch (e) {
        return false;
      }
    }
  }
];
