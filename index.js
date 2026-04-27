

document.addEventListener('click', function(e) {

    if (e.target.dataset.add) {
        addToCart(e.target.dataset.add)
    }

    else if (e.target.id === 'complete-order-btn') {
        completeOrderModal()
    }

    else if (e.target.dataset.remove) {
        removeFromCart(e.target.dataset.remove, e.target)
    }

})

const modalForm = document.querySelector('form')

modalForm.addEventListener('submit', function(e) {
    e.preventDefault()

    const formData = new FormData(modalForm)
    const fullName = formData.get('name')

    modalForm.classList.add('hidden')

    orderConfirmation(fullName)

})

function orderConfirmation(fullName) {
    document.querySelector('.main-section').innerHTML += `
        <h1 id="order-confirmation-message">Thanks, ${fullName}! Your order is on its way!</h1>
    `

    document.getElementsByClassName('billing-info')[0].classList.add('hidden')
}           

let cartPrice = []
let cartItems = 0

function addToCart(foodId) {
    cartItems += 1
    document.getElementsByClassName('billing-info')[0].classList.remove('hidden')
    const foodTitle = document.getElementById(`${foodId}-title`).textContent
    const foodPrice = document.getElementById(`${foodId}-price`).textContent.slice(1)
        
    const billingInfoFood = document.getElementById('billing-info-food')
    billingInfoFood.innerHTML += `
        <div id=${foodId}-billing class="individual-food-billing">
            <div>
                <p>${foodTitle}</p>
                <button class="remove-btn" data-remove="${foodId}">remove</button>
            </div>
            <p class="price">$${foodPrice}</p>
        </div>
    `
    cartPrice.push(Number(foodPrice))
    document.getElementById('total-price').textContent = "$" + cartPrice.reduce((total, curr) => total + curr)   
}


function completeOrderModal() {

    document.querySelector('#payment-modal').classList.remove('hidden')
    
}

function removeFromCart(foodId, parent) {

    cartItems--

    if (cartItems === 0) {
        document.getElementsByClassName('billing-info')[0].classList.add('hidden')

    } 

    const foodToDelete = document.getElementById(`${foodId}-billing`)
    foodToDelete.remove()
        
    const foodPrice = Number(document.getElementById(`${foodId}-price`).textContent.slice(1))
    const index = cartPrice.indexOf(foodPrice)
    cartPrice.splice(index, 1)
        
    document.getElementById('total-price').textContent = "$" + cartPrice.reduce((total, curr) => total + curr)


}   
