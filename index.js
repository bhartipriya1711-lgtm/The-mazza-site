let currentSlide = 0;
    const itemsPerSlide = 3;
    
    function updateSlider() {
      const cards = document.querySelectorAll('.drink-card');
      
      cards.forEach((card, index) => {
        // Hide all cards initially
        card.style.display = 'none';
      });
      
      // Show only 3 cards based on current slide
      for (let i = 0; i < itemsPerSlide; i++) {
        const cardIndex = (currentSlide + i) % cards.length;
        cards[cardIndex].style.display = 'block';
      }
    }
    
    function nextDrink() {
      const cards = document.querySelectorAll('.drink-card');
      currentSlide = (currentSlide + 1) % cards.length;
      updateSlider();
    }
    
    function previousDrink() {
      const cards = document.querySelectorAll('.drink-card');
      currentSlide = (currentSlide - 1 + cards.length) % cards.length;
      updateSlider();
    }

    function renderRatingStars(rating) {
      return Array.from({ length: 5 }, (_, index) => index < rating ? '★' : '☆').join('');
    }

    function getReviewsFromStorage() {
      try {
        return JSON.parse(localStorage.getItem('mazzaReviews') || '[]');
      } catch (error) {
        return [];
      }
    }

    function saveReviewsToStorage(reviews) {
      localStorage.setItem('mazzaReviews', JSON.stringify(reviews));
    }

    function renderReviews(reviews, currentEmail) {
      const reviewList = document.getElementById('reviewList');
      reviewList.innerHTML = '';

      if (!reviews.length) {
        reviewList.innerHTML = '<div class="review-empty" id="reviewEmpty">No reviews yet. Submit your feedback and see it appear here.</div>';
        return;
      }

      reviews.forEach((review) => {
        const card = document.createElement('div');
        card.className = 'review-card';

        const header = document.createElement('div');
        header.className = 'review-card-header';

        const heading = document.createElement('h3');
        heading.textContent = review.name || 'Anonymous';
        header.appendChild(heading);

        if (currentEmail && review.email.toLowerCase() === currentEmail.toLowerCase()) {
          const deleteButton = document.createElement('button');
          deleteButton.type = 'button';
          deleteButton.className = 'review-delete-btn';
          deleteButton.innerHTML = '🗑';
          deleteButton.title = 'Delete this review';
          deleteButton.addEventListener('click', () => {
            deleteReview(review.id);
          });
          header.appendChild(deleteButton);
        }

        const subText = document.createElement('p');
        subText.style.fontWeight = '600';
        subText.style.marginBottom = '12px';
        subText.textContent = review.email;

        if (review.rating > 0) {
          const ratingStars = document.createElement('div');
          ratingStars.className = 'review-rating';
          ratingStars.textContent = `Rating: ${renderRatingStars(review.rating)}`;
          card.appendChild(ratingStars);
        }

        const feedbackText = document.createElement('p');
        feedbackText.textContent = review.message || 'No feedback text provided.';

        card.appendChild(header);
        card.appendChild(subText);
        card.appendChild(feedbackText);
        reviewList.appendChild(card);
      });
    }

    function deleteReview(reviewId) {
      const reviews = getReviewsFromStorage().filter((review) => review.id !== reviewId);
      saveReviewsToStorage(reviews);
      const currentEmail = localStorage.getItem('mazzaCurrentUserEmail') || '';
      renderReviews(reviews, currentEmail);
    }

    document.addEventListener('DOMContentLoaded', function() {
      updateSlider();

      const feedbackForm = document.querySelector('.feedback-container form');
      const feedbackName = document.getElementById('feedbackName');
      const feedbackEmail = document.getElementById('feedbackEmail');
      const feedbackMessage = document.getElementById('feedbackMessage');
      const starRating = document.getElementById('starRating');
      const ratingInput = document.getElementById('ratingInput');
      let selectedRating = 0;
      let currentUserEmail = localStorage.getItem('mazzaCurrentUserEmail') || '';

      if (currentUserEmail && feedbackEmail) {
        feedbackEmail.value = currentUserEmail;
      }

      function updateStarUI(value) {
        selectedRating = value;
        if (ratingInput) {
          ratingInput.value = value;
        }
        if (starRating) {
          starRating.querySelectorAll('.star').forEach((star) => {
            star.classList.toggle('selected', Number(star.dataset.value) <= value);
          });
        }
      }

      if (starRating) {
        starRating.addEventListener('click', (event) => {
          const star = event.target.closest('.star');
          if (!star) return;
          updateStarUI(Number(star.dataset.value));
        });

        starRating.addEventListener('mouseover', (event) => {
          const star = event.target.closest('.star');
          if (!star) return;
          const hoverValue = Number(star.dataset.value);
          starRating.querySelectorAll('.star').forEach((item) => {
            item.classList.toggle('hovered', Number(item.dataset.value) <= hoverValue);
          });
        });

        starRating.addEventListener('mouseout', () => {
          starRating.querySelectorAll('.star').forEach((item) => {
            item.classList.remove('hovered');
          });
        });
      }

      if (feedbackEmail) {
        feedbackEmail.addEventListener('input', () => {
          currentUserEmail = feedbackEmail.value.trim().toLowerCase();
          renderReviews(getReviewsFromStorage(), currentUserEmail);
        });
      }

      const savedReviews = getReviewsFromStorage();
      renderReviews(savedReviews, currentUserEmail);

      if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(event) {
          event.preventDefault();

          const name = feedbackName?.value.trim() || '';
          const email = feedbackEmail?.value.trim().toLowerCase() || '';
          const message = feedbackMessage?.value.trim() || '';
          const rating = Number(ratingInput?.value || 0);

          const reviews = getReviewsFromStorage();
          reviews.push({ id: Date.now(), name, email, message, rating });
          saveReviewsToStorage(reviews);
          localStorage.setItem('mazzaCurrentUserEmail', email);
          currentUserEmail = email;

          renderReviews(reviews, currentUserEmail);
          feedbackForm.reset();
          updateStarUI(0);
          window.location.hash = '#review';
        });
      }
    });
    
    // Also run immediately in case DOM is already loaded
    if (document.readyState === 'complete' || document.readyState === 'interactive') {
      updateSlider();
    }
 