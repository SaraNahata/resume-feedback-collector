const params = new URLSearchParams(window.location.search);
const publicId = params.get('id');

if (!publicId) {
  document.body.innerHTML = '<h2 style="color:white; text-align:center; margin-top:100px;">Invalid dashboard link.</h2>';
}

async function loadDashboard() {
  try {
    // Fetch feedback data
    const res = await fetch(`http://localhost:5000/api/feedback/${publicId}`);
    const data = await res.json();

    // Fetch resume info
    const resumeRes = await fetch(`http://localhost:5000/api/resume/${publicId}`);
    const resumeData = await resumeRes.json();

    // Fill summary cards
    document.getElementById('totalResponses').textContent = data.feedbacks.length;
    document.getElementById('avgRating').textContent = `⭐ ${data.averageRating}`;
    document.getElementById('resumeName').textContent = resumeData.filename;
    document.getElementById('uploadDate').textContent = new Date(resumeData.createdAt).toLocaleDateString();

    // Rating breakdown
    const counts = [0, 0, 0, 0, 0];
    data.feedbacks.forEach(f => counts[f.rating - 1]++);
    const barsHTML = counts.map((count, i) => `
      <div class="bar-row">
        <span>${i + 1}★</span>
        <div class="bar-track">
          <div class="bar-fill" style="width: ${data.feedbacks.length ? (count / data.feedbacks.length) * 100 : 0}%"></div>
        </div>
        <span>${count}</span>
      </div>
    `).reverse().join('');
    document.getElementById('ratingBars').innerHTML = barsHTML;

    // Feedback list
    if (data.feedbacks.length === 0) {
      document.getElementById('feedbackItems').innerHTML = '<p style="opacity:0.5">No feedback yet.</p>';
      return;
    }
    const listHTML = data.feedbacks.map(f => `
      <div class="feedback-card">
        <div class="feedback-top">
          <span>${'★'.repeat(f.rating)}${'☆'.repeat(5 - f.rating)}</span>
          <span class="feedback-date">${new Date(f.createdAt).toLocaleDateString()}</span>
        </div>
        <p>${f.comment || 'No comment left.'}</p>
      </div>
    `).join('');
    document.getElementById('feedbackItems').innerHTML = listHTML;

  } catch (err) {
    console.error(err);
  }
}

loadDashboard();