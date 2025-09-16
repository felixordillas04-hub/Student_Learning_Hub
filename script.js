// Navigation and Modal Handling
document.addEventListener('DOMContentLoaded', function() {
    // Get the modal
    const modal = document.getElementById('comingSoonModal');
    
    // Get the <span> element that closes the modal
    const closeBtn = document.getElementsByClassName('close')[0];
    
    // Get all navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    
    // When the user clicks on a navigation link
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            modal.style.display = 'block';
        });
    });
    
    // When the user clicks on <span> (x), close the modal
    closeBtn.onclick = function() {
        modal.style.display = 'none';
    };
    
    // When the user clicks anywhere outside of the modal, close it
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    };
    
    // Generate initial array on page load
    generateArray();
});

// Binary Converter Function
function convertToBinary() {
    const decimalInput = document.getElementById('decimalInput').value;
    if (decimalInput === '') {
        document.getElementById('binaryResult').textContent = 'Please enter a number';
        return;
    }
    
    const decimalNumber = parseInt(decimalInput);
    if (isNaN(decimalNumber)) {
        document.getElementById('binaryResult').textContent = 'Please enter a valid number';
        return;
    }
    
    const binaryNumber = decimalNumber.toString(2);
    document.getElementById('binaryResult').textContent = `Binary: ${binaryNumber}`;
}

// Sorting Algorithm Visualizer
let array = [];

function generateArray() {
    array = [];
    const container = document.getElementById('array-container');
    container.innerHTML = '';
    
    for (let i = 0; i < 20; i++) {
        array.push(Math.floor(Math.random() * 100) + 10);
        const bar = document.createElement('div');
        bar.style.height = `${array[i]}px`;
        bar.style.width = '20px';
        bar.style.backgroundColor = '#4a69bd';
        container.appendChild(bar);
    }
}

async function bubbleSort() {
    const bars = document.getElementById('array-container').children;
    const len = array.length;
    
    for (let i = 0; i < len; i++) {
        for (let j = 0; j < len - i - 1; j++) {
            // Highlight the bars being compared
            bars[j].style.backgroundColor = '#e74c3c';
            bars[j + 1].style.backgroundColor = '#e74c3c';
            
            // Wait for a short period to visualize the comparison
            await new Promise(resolve => setTimeout(resolve, 100));
            
            if (array[j] > array[j + 1]) {
                // Swap the array elements
                let temp = array[j];
                array[j] = array[j + 1];
                array[j + 1] = temp;
                
                // Update the bar heights
                bars[j].style.height = `${array[j]}px`;
                bars[j + 1].style.height = `${array[j + 1]}px`;
            }
            
            // Reset the color
            bars[j].style.backgroundColor = '#4a69bd';
            bars[j + 1].style.backgroundColor = '#4a69bd';
        }
        
        // Mark the sorted element
        bars[len - i - 1].style.backgroundColor = '#27ae60';
    }
}