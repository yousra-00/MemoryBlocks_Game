const startButton = document.querySelector(".start-btn");

startButton.onclick = () => {
let startBackground = document.querySelector(".start");
startBackground.remove();


setInterval(countDown, 1000);

};

window.onload = () =>{
    document.querySelector('.game-over').style.display = 'none';
    document.querySelector('.win').style.display = 'none';
}


// create count down time
function countDown() {
    
    const myCount = document.querySelector('.time');
    let counter = parseInt(myCount.innerText);
    counter--;

    if( counter >= 0 ) {
        myCount.innerText = counter;
    }

    if(counter === 0) {
        myCount.innerText = "time finshed";
        document.querySelector('.game-over').style.display = 'block';
         document.querySelector('#lose').play();
    }

    if(counter <= 10) {
        myCount.style.color = "red";
    }
    
    

}

let blocksContainer = document.querySelector('.memory-game-blocks');

//make arrayfrom game blocks
let blocks = Array.from(blocksContainer.children);
let orderRange = [...Array(blocks.length).keys()];

shuffle(orderRange);


// add order css property to game blocks
  blocks.forEach((block, index) => {

    block.style.order = orderRange[index];

    //Add click event
    block.addEventListener('click', function () {

        flipBlock(block);

    });

});

//flipp block function

function flipBlock(selectedBlock) {
    //Add class is-flipped
    selectedBlock.classList.add('is-flipped');

    let allFlippedBlocks = blocks.filter(flippedBlock => flippedBlock.classList.contains('is-flipped'));

    //if there is two flipped blocks
    if(allFlippedBlocks.length === 2) {

        stopClicking();
        checkMatchedBlocks(allFlippedBlocks[0], allFlippedBlocks[1]);

    }
}


function stopClicking() {
    // add class no-clicking to main container
    blocksContainer.classList.add('no-clicking');

    // remove class no-clicking from main container
    setTimeout(() => {
        blocksContainer.classList.remove('no-clicking');
    }, 1000);
}

// Check Matched Block

function checkMatchedBlocks(firstBlock, secondBlock) {
    let triesElement = document.querySelector('.tries');
    let rightTries = document.querySelector('.matched');

    

    if(firstBlock.dataset.technology === secondBlock.dataset.technology) {
        firstBlock.classList.remove('is-flipped');
        secondBlock.classList.remove('is-flipped');

        firstBlock.classList.add('has-match');
        secondBlock.classList.add('has-match');
        
        rightTries.innerHTML = parseInt(rightTries.innerHTML) + 1;
        if(rightTries.innerHTML == 6) {
            document.querySelector('.win').style.display = "block";
            document.querySelector('#win').play();
            
        }

        document.getElementById('success').play();
    } else {

        triesElement.innerHTML = parseInt(triesElement.innerHTML) + 1;
         document.querySelector('#fail').play();
        document.querySelector('.win-info').innerText = triesElement.innerHTML;

        setTimeout(() => {
            firstBlock.classList.remove('is-flipped');
            secondBlock.classList.remove('is-flipped');
        }, 1000);
        
    }
   


}

// Shuffle Function

function shuffle(array) {
    //Settings vars
    let current = array.length,
        temp,
        random;

    while (current > 0) {
        //Get Random Number
        random = Math.floor(Math.random() * current);

        current--;


        temp = array[current];

        array[current] = array[random];

        array[random] = temp;
    }
    return array;
}

