// console.log(Math);
// console.log(Math.random()); // generates a random number from 0-1 excluding 1
// console.log(Math.random()*3);
// console.log(Math.floor(0.5));
// console.log(Math.floor(1.5));
// console.log(Math.floor(2.99));
// const computerChoice=Math.floor(Math.random()*3)
// console.log(computerChoice);

// const buttons=document.querySelectorAll('li button')
// console.log(buttons);
// buttons.forEach((button)=>{console.log(button.textContent);
// })

const buttons = document.querySelectorAll('li button');
// console.log(buttons);
// console.log(buttons.length);
buttons.forEach((button, index) => {
    // console.log(button);
    button.addEventListener('click', () => {
        console.log(button.textContent, index)
        const userChoice = index
        const computerChoice = Math.floor(Math.random() * 2)
        // console.log(userChoice, computerChoice);
        // location.href = './winner.html?user=0&computer=1'
        location.href = `./winner.html?user=${userChoice}&computer=${computerChoice}`

    })
});
// console.log(location);
// console.log(location.href);
// location.href='https://google.com'
