const lessonBtns = () => {
    const url = "https://openapi.programming-hero.com/api/levels/all"
    fetch(url)
        .then((abc) => abc.json())
        .then(abc2 => displayBtns(abc2.data))
}
const displayBtns = (btns) => {
    const btnsContainer = document.getElementById('lesson-btns');
    btnsContainer.innerHTML = ""
    for (const btn of btns) {
        const btnsDiv = document.createElement('div')
        btnsDiv.innerHTML = `
        <button id="lesson-btn-${btn.level_no}" onclick="showCard(${btn.level_no})" class="btn btn-outline btn-primary less-btn"><i class="fa-solid fa-book-open"></i> Lesson-${btn.level_no}</button>
        `
        btnsContainer.appendChild(btnsDiv)
    }
}
lessonBtns()

const removeActive = () => {
    const lessBtn = document.querySelectorAll(".less-btn")
    lessBtn.forEach(btn => {
        btn.classList.remove('active')
    });
}


const showCard = (id) => {
    manageSpeen(true)
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    fetch(url)
        .then((res) => res.json())
        .then(data => {
            displayCards(data.data)
            removeActive()
            const clickBtn = document.getElementById(`lesson-btn-${id}`)
            clickBtn.classList.add("active")
        })
}
const displayCards = (datas) => {
    const cardContainer = document.getElementById('card-container')
    cardContainer.innerHTML = ""

    if (datas.length == 0) {

        cardContainer.innerHTML = `<div class="col-span-full text-center my-10 space-y-5">
                    <img class="mx-auto" src="./assets/alert-error.png" alt="">
                    <p class="text-gray-600">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                    <h1 class="text-4xl font-semibold">নেক্সট Lesson এ যান</h1>
                </div>`
    }

    datas.forEach(data => {
        const card = document.createElement('div')
        card.innerHTML = `
        <div class="bg-white rounded-lg p-5 space-y-4">
                    <h2 class="text-xl font-bold">${data.word ? data.word : "Word can't find"}</h2>
                    <p>Meaning /Pronounciation</p>
                    <h1 class="text-2xl font-medium font-bangla">"${data.meaning ? data.meaning : "meaning can't find"} /${data.pronunciation ? data.pronunciation : "pronunciation can't find"}"</h1>
                    <div class="flex justify-between items-center mt-4">
                        <button onclick="showDtails(${data.id})" class="btn"><i class="fa-solid fa-circle-info"></i></button>
                        <button onclick="pronounceWord('${data.word}')" class="btn"><i class="fa-solid fa-volume-high"></i></button>
                    </div>
                </div>
        `
        cardContainer.appendChild(card)
    });
    manageSpeen(false)
}

const showDtails = (id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`
    fetch(url)
        .then((res) => res.json())
        .then(dtails => displayDtails(dtails.data))
}
const displayDtails = (word) => {
    console.log(word)
    const detilsBox = document.getElementById('detils-box')
    detilsBox.innerHTML = `
    <div class="p-4 rounded-l">
                <h1 class="text-lg font-bold">${word.word} (<i class="fa-solid fa-microphone-lines"></i> :${word.pronunciation})</h1>
                <div class="my-3">
                    <h3 class="mb-2 font-semibold">Meaning</h3>
                    <p>${word.meaning}</p>
                </div>
                <div class="my-3">
                    <h3 class="mb-1 font-semibold">Example</h3>
                    <p>${word.sentence}</p>
                </div>
                <div class="my-3">
                    <h3 class="mb-2 font-semibold">সমার্থক শব্দ গুলো</h3>
                    
                </div>
                <div>${showsyn(word.synonyms)}</div>
            </div>
    `

    document.getElementById('modalBox').showModal()
}

const showsyn = (arr) => {
    const allEl = arr.map(el => `<span class="btn">${el}</span>`)
    return allEl.join(" ")
}

const manageSpeen = (status) => {
    if (status == true) {
        document.getElementById('load-speen').classList.remove('hidden')
        document.getElementById('card-container').classList.add('hidden')
    } else {
        document.getElementById('load-speen').classList.add('hidden')
        document.getElementById('card-container').classList.remove('hidden')
    }
}

document.getElementById('search-btn').addEventListener('click', () => {
    removeActive()
    const value = document.getElementById('input-btn')
    const searchValue = value.value.trim().toLowerCase();

    fetch("https://openapi.programming-hero.com/api/words/all")
        .then((res) => res.json())
        .then(data => {
            const allWord = data.data
            const filterWord = allWord.filter(word => word.word.toLowerCase().includes(searchValue))
            displayCards(filterWord)
        })

})

function pronounceWord(word) {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "en-EN"; // English
    window.speechSynthesis.speak(utterance);
}