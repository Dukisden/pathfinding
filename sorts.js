'use strict';



let messy = [];
for (let i = 0; i < 1000000; i++) {
   // messy.push(randomHexColorCode());
   messy.push(Math.floor(Math.random()*10000));
}
console.log(messy);
let messy1 = [...messy];
let messy2 = [...messy];
let messy3 = [...messy];
let messy4 = [...messy];
let messy5 = [...messy];
let messy6 = [...messy];
let messy7 = [...messy];
let messy8 = [...messy];

console.time('default js sort');
messy1.sort((a,b)=>[a-b]);
console.timeEnd('default js sort');

// console.time('bubblesort 1');
// bubbleSort1(messy2);
// console.timeEnd('bubblesort 1');

// console.time('bubblesort 2');
// bubbleSort2(messy3);
// console.timeEnd('bubblesort 2');

// console.time('bubblesort 3');
// bubbleSort3(messy4);
// console.timeEnd('bubblesort 3');

// console.time('bubblesort 4');
// bubbleSort4(messy5);
// console.timeEnd('bubblesort 4');

console.time('quicksort_bad');
messy6 = quicksort_bad(messy6);
console.timeEnd('quicksort_bad');

console.time('quicksort_gpt');
messy7 = quicksort_gpt(messy7);
console.timeEnd('quicksort_gpt');

console.time('quicksort - proper');
messy8 = quicksort_proper(messy8);
console.timeEnd('quicksort - proper');

// console.time('quicksort_wip');
// quicksort_wip(messy);
// console.timeEnd('quicksort_wip');


function quicksort_bad(array) {
   const len = array.length;

   if (len < 2) {return array;}

   const pivot = (array[0] + array[Math.floor(len*0.25)] + array[Math.floor(len*0.5)] + array[Math.floor(len*0.75)] + array[len-1])/5;
   const a = [];
   const b = [];
   const c = [];
   for (let i = 0; i < len; i++) {
      const value = array[i];
      if (value < pivot) {
         a.push(value);
      } else if (value > pivot) {
         b.push(value);
      } else {
         c.push(value);
      }
   }

   if (a.length + b.length === 0) {
      return c;
   }

   return quicksort_bad(a).concat(quicksort_bad(c.concat(b)));
}

function quicksort_wip(array, startIndex = 0, endIndex) {
   endIndex = endIndex ?? array.length;
   if ((endIndex - startIndex) < 2) {return array;}
   
   const pivot = (array[startIndex] + array[Math.floor(endIndex*0.25)] + array[Math.floor(endIndex*0.5)] + array[Math.floor(endIndex*0.75)] + array[endIndex-1])/5;
   console.log(pivot, startIndex, endIndex, array);
   let minIndex = startIndex, maxIndex = endIndex;

   while (minIndex <= maxIndex) {
      for (let i = startIndex; i < endIndex; i++) {
         const value = array[i];
         if (value > pivot) {
            minIndex = i;
         }
      }
      for (let j = endIndex-1; j >= startIndex; j--) {
         const value = array[j];
         if (value < pivot) {
            maxIndex = j;
         }
      }
      const a = array[minIndex];
      const b = array[maxIndex];
      array[minIndex] = b;
      array[maxIndex] = a;
   }



   //
   if (minIndex === endIndex) {
      return;
   }
   quicksort_wip(array, 0, minIndex);
}

function quicksort_gpt(arr, left = 0, right = arr.length - 1) {
   if (left < right) {
      const pivot = arr[right];
      let i = left - 1;
   
      for (let j = left; j < right; j++) {
         if (arr[j] < pivot) {
            i++;
            const temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
         }
      }
      const temp = arr[i + 1];
      arr[i + 1] = arr[right];
      arr[right] = temp;
      const pivotIndex = i + 1;
      
      quicksort_gpt(arr, left, pivotIndex - 1);
      quicksort_gpt(arr, pivotIndex + 1, right);
   }
   return arr;
}

function quicksort_proper(array, left = 0, right = array.length-1) {
   if (array.length > 1) {
      const pivot = array[Math.floor((right + left) / 2)]; //middle element
      let i = left; //left pointer
      let j = right; //right pointer
      while (i <= j) {
         while (array[i] < pivot) {
            i++;
         }
         while (array[j] > pivot) {
            j--;
         }
         if (i <= j) {
            const temp = array[i];
            array[i] = array[j];
            array[j] = temp;
            i++;
            j--;
         }
      }

      if (left < i - 1) { //more elements on the left side of the pivot
         quicksort_proper(array, left, i - 1);
      }
      if (i < right) { //more elements on the right side of the pivot
         quicksort_proper(array, i, right);
      }
   }
   return array;
}




function bubbleSort1(messy) { // B tier
   let sorted = false;
   while (!sorted) {
      sorted = true;
      for (let i = 0; i < messy.length-1; i++) {
         const a = messy[i];
         const b = messy[i+1];
         if (a > b) {
            sorted = false;
            messy[i] = b;
            messy[i+1] = a;
         }
      }
   }
}

function bubbleSort2(messy) { // low S tier
   let loop = 0;
   while (loop++ < messy.length) {
      for (let i = 0; i < messy.length-loop; i++) {
         const a = messy[i];
         const b = messy[i+1];
         if (a > b) {
            messy[i] = b;
            messy[i+1] = a;
         }
      }
   }
}

function bubbleSort3(messy) { // high S tier
   for (let i = 0; i < messy.length; ++i) {
      for (let j = 0; j < messy.length - (i + 1); ++j) {
         const left = messy[j];
         const right = messy[j+1];
         if (left > right) {
            messy[j] = right;
            messy[j+1] = left;
         }
      }
   }
}

function bubbleSort4(messy) { // A tier

   var i, j;
   var len = messy.length;

   var isSwapped = false;

   for (i = 0; i < len; i++) {

       isSwapped = false;

       for (j = 0; j < (len - i - 1); j++) {
           if (messy[j] > messy[j + 1]) {
               var temp = messy[j]
               messy[j] = messy[j + 1];
               messy[j + 1] = temp;
               isSwapped = true;
           }
       }

       // IF no two elements were swapped
       // by inner loop, then break 
       if (!isSwapped) {
           break;
       }
   }

}

function printArray(array) {
   const body = document.querySelector('body');
   body.appendChild(document.createElement("hr"));
   for (const el of array) {
      const div = document.createElement("DIV");
      div.style.display = "inline-block";
      div.style.height = "20px";
      div.style.width = "30px";
      if (typeof el === 'number') {
         div.textContent = el;            
      } else {
         div.style.backgroundColor = el;            
      }
      body.appendChild(div);
   }
}

function randomHexColorCode() {
   return '#' + Math.floor(Math.random()*16777215).toString(16);    
};