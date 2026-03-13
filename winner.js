// console.log(location.href)
// console.log(location.search)

const params = new URLSearchParams(location.search)
// console.log(params);

const user = params.get('user')
// console.log(user);
const computer = params.get('computer')
// console.log(computer);

// const userImage=document.createElement('img')
// userImage.src='images/0.png'
// console.dir(userImage)
// document.body.appendChild(userImage)

const userImage = document.querySelector('.your-pic img')
const computerImage = document.querySelector('.computer-pic img')
userImage.src = `images/${user}.png`
computerImage.src = `images/${computer}.png`
document.querySelector('.play-again').addEventListener('click', () => {
    location.href = `./index.html`
})

const youWinText = document.querySelector('.you-win')
const computerWinsText = document.querySelector('.computer-wins')

const winner = ''
const winCombos = {
    '0': { beats: '2', losesTo: '1' },
    '1': { beats: '0', losesTo: '2' },
    '2': { beats: '1', losesTo: '0' },
}
// console.log(winCombos['1'].beats);

const checkWinner = () => {
    if (user === computer) {
        console.log('tie');
        youWinText.textContent = 'tie'
        computerWinsText.textContent = 'tie'
        return
    }
    const isUserWinner = winCombos[user].beats === computer
    // console.log(isUserWinner);
    if (isUserWinner) {
        youWinText.textContent = 'you win'
        document.body.classList.add('you-win')
    } else {
        computerWinsText.textContent = 'computer wins'
        document.body.classList.add('computer-wins')
    }
}
checkWinner()