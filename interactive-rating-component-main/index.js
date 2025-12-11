const ratingButtons = document.querySelectorAll('.btn-rating');
const submitBtn = document.querySelector('.submit');
const ratingState = document.querySelector('.rating-state');
const thankYouState = document.querySelector('.main-container-thank-you-state');
const selectedSpan = document.getElementById('selected');

let selectedRating = null;

ratingButtons.forEach(button => {
  button.addEventListener('click', () => {
    ratingButtons.forEach(btn => btn.classList.remove('selected'));
    button.classList.add('selected');
    selectedRating = button.textContent;
  });
});

submitBtn.addEventListener('click', () => {
  if (!selectedRating) {
    alert('Select rating');
    return;
  }
  selectedSpan.textContent = selectedRating;
  ratingState.classList.add('hidden');
  thankYouState.classList.remove('hidden');
});
