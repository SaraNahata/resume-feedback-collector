let selectedRating = 0;

document.querySelectorAll('.stars span').forEach(star => {
  star.addEventListener('click', () => {
    selectedRating = star.dataset.value;
    document.querySelectorAll('.stars span').forEach((s, i) => {
      s.classList.toggle('selected', i < selectedRating);
    });
    document.getElementById('rating').textContent = `You rated: ${selectedRating}/5`;
  });
});

const params = new URLSearchParams(window.location.search);
const publicId = params.get('id');

async function loadResume() {
  try {
    const res = await fetch(
      `http://localhost:5000/api/resume/${publicId}`
    );

    const data = await res.json();

    document.getElementById('resumeViewer').src =
      `http://localhost:5000/uploads/${data.filename}`;
  } catch (err) {
    console.error(err);
  }
}

document
  .getElementById('upload-button')
  .addEventListener('click', async () => {

    if (!selectedRating) {
      alert('Please select rating.');
      return;
    }

    const comment =
      document.getElementById('comment').value;

    try {
      const res = await fetch(
        `http://localhost:5000/api/feedback/${publicId}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            rating: selectedRating,
            comment
          })
        }
      );

      const data = await res.json();

      alert(data.message);

    } catch (err) {
      console.error(err);
      alert('Failed to submit feedback.');
    }
});

loadResume();